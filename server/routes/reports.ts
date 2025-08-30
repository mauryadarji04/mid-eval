import express from 'express';
import { Report } from '../models/Report';
import { User } from '../models/User';
import { authenticateToken, requireRole } from '../middleware/auth';
import { validateReport, simulateSatelliteAnalysis } from '../utils/aiValidation';

const router = express.Router();

// Create new report (community only)
router.post('/', authenticateToken, requireRole(['community']), async (req, res) => {
  try {
    const { title, description, location, coordinates, photos, urgency } = req.body;

    if (!title || !description || !location || !coordinates) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // AI validation
    const validation = validateReport(title, description, location, photos || []);
    const satelliteData = simulateSatelliteAnalysis();

    const report = new Report({
      title,
      description,
      location,
      coordinates,
      photos: photos || [],
      reporterId: req.user._id,
      reporterName: req.user.name,
      priority: validation.riskLevel,
      validated: validation.isValid,
      aiScore: validation.confidence,
      riskFactors: validation.riskFactors,
      satelliteAnalysis: satelliteData
    });

    await report.save();

    // Update user points and stats
    const pointsEarned = validation.riskLevel === 'critical' ? 100 : 
                        validation.riskLevel === 'high' ? 75 :
                        validation.riskLevel === 'medium' ? 50 : 25;

    await User.findByIdAndUpdate(req.user._id, {
      $inc: { points: pointsEarned, reportsSubmitted: 1 }
    });

    res.status(201).json({
      report,
      pointsEarned,
      message: 'Report submitted successfully'
    });
  } catch (error) {
    console.error('Create report error:', error);
    res.status(500).json({ error: 'Failed to create report' });
  }
});

// Get all reports (authority only)
router.get('/', authenticateToken, requireRole(['authority']), async (req, res) => {
  try {
    const { priority, status, search, page = 1, limit = 20 } = req.query;
    
    const filter: any = {};
    
    if (priority && priority !== 'all') {
      filter.priority = priority;
    }
    
    if (status && status !== 'all') {
      filter.status = status;
    }
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { reporterName: { $regex: search, $options: 'i' } }
      ];
    }

    const reports = await Report.find(filter)
      .sort({ timestamp: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .populate('reporterId', 'name email avatar');

    const total = await Report.countDocuments(filter);

    res.json({
      reports,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get reports error:', error);
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

// Update report status (authority only)
router.patch('/:id/status', authenticateToken, requireRole(['authority']), async (req, res) => {
  try {
    const { status, notes } = req.body;
    const reportId = req.params.id;

    if (!['approved', 'rejected', 'investigating'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const report = await Report.findByIdAndUpdate(
      reportId,
      {
        status,
        reviewedBy: req.user._id,
        reviewedAt: new Date(),
        reviewNotes: notes || null
      },
      { new: true }
    );

    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }

    res.json({ report, message: 'Report status updated successfully' });
  } catch (error) {
    console.error('Update report error:', error);
    res.status(500).json({ error: 'Failed to update report' });
  }
});

// Get user's reports (community only)
router.get('/my-reports', authenticateToken, requireRole(['community']), async (req, res) => {
  try {
    const reports = await Report.find({ reporterId: req.user._id })
      .sort({ timestamp: -1 })
      .limit(50);

    res.json({ reports });
  } catch (error) {
    console.error('Get user reports error:', error);
    res.status(500).json({ error: 'Failed to fetch user reports' });
  }
});

// Get dashboard stats (authority only)
router.get('/stats', authenticateToken, requireRole(['authority']), async (req, res) => {
  try {
    const [critical, high, medium, low, resolved] = await Promise.all([
      Report.countDocuments({ priority: 'critical', status: { $ne: 'approved' } }),
      Report.countDocuments({ priority: 'high', status: { $ne: 'approved' } }),
      Report.countDocuments({ priority: 'medium', status: { $ne: 'approved' } }),
      Report.countDocuments({ priority: 'low', status: { $ne: 'approved' } }),
      Report.countDocuments({ 
        status: 'approved',
        reviewedAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
      })
    ]);

    res.json({
      critical,
      high,
      medium,
      low,
      resolved
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

export default router;