export interface ValidationResult {
  isValid: boolean;
  confidence: number;
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  riskFactors: string[];
  recommendation: string;
}

export function validateReport(
  title: string,
  description: string,
  location: string,
  photos: string[]
): ValidationResult {
  const keywords = {
    critical: ['cutting', 'clearing', 'machinery', 'destruction', 'illegal', 'chainsaw', 'bulldozer'],
    high: ['dumping', 'chemical', 'oil', 'pollution', 'waste', 'spill', 'contamination'],
    medium: ['plastic', 'debris', 'litter', 'erosion', 'damage', 'threat'],
    low: ['growth', 'healthy', 'restoration', 'positive', 'recovery', 'planting', 'conservation']
  };

  const text = `${title} ${description}`.toLowerCase();
  let riskLevel: 'critical' | 'high' | 'medium' | 'low' = 'low';
  const riskFactors: string[] = [];

  // Analyze text for risk indicators
  for (const [level, words] of Object.entries(keywords)) {
    for (const word of words) {
      if (text.includes(word)) {
        if (level === 'critical') {
          riskLevel = 'critical';
          riskFactors.push(`Critical activity detected: ${word}`);
        } else if (level === 'high' && riskLevel !== 'critical') {
          riskLevel = 'high';
          riskFactors.push(`High risk factor: ${word}`);
        } else if (level === 'medium' && !['critical', 'high'].includes(riskLevel)) {
          riskLevel = 'medium';
          riskFactors.push(`Environmental concern: ${word}`);
        } else if (level === 'low' && riskLevel === 'low') {
          riskFactors.push(`Positive indicator: ${word}`);
        }
      }
    }
  }

  // Factor in photo count
  if (photos.length > 2) {
    riskFactors.push('Multiple photo evidence provided');
  }

  // Location-based risk assessment
  if (text.includes('protected') || text.includes('reserve')) {
    if (riskLevel !== 'low') {
      riskFactors.push('Protected area violation');
    }
  }

  // Calculate confidence based on factors
  const baseConfidence = 70;
  const factorBonus = riskFactors.length * 5;
  const photoBonus = photos.length * 3;
  const confidence = Math.min(95, baseConfidence + factorBonus + photoBonus);

  const recommendations = {
    critical: 'Immediate field investigation required. Deploy emergency response team.',
    high: 'Urgent review needed. Schedule field verification within 24 hours.',
    medium: 'Standard review process. Verify within 3-5 days.',
    low: 'Positive development. Monitor for continued progress.'
  };

  return {
    isValid: confidence > 50,
    confidence,
    riskLevel,
    riskFactors,
    recommendation: recommendations[riskLevel]
  };
}

export function simulateSatelliteAnalysis(): {
  changeDetected: boolean;
  changeType: string;
  confidence: number;
  analysis: string;
} {
  const changes = [
    { type: 'Vegetation loss', confidence: 92, analysis: 'Significant reduction in mangrove canopy detected' },
    { type: 'Water pollution', confidence: 85, analysis: 'Unusual discoloration patterns in water bodies' },
    { type: 'Land reclamation', confidence: 88, analysis: 'New fill material detected in coastal areas' },
    { type: 'Coastal erosion', confidence: 78, analysis: 'Shoreline retreat patterns observed' },
    { type: 'No significant changes', confidence: 15, analysis: 'Stable mangrove ecosystem conditions' },
  ];

  const randomChange = changes[Math.floor(Math.random() * changes.length)];
  
  return {
    changeDetected: randomChange.confidence > 50,
    changeType: randomChange.type,
    confidence: randomChange.confidence,
    analysis: randomChange.analysis
  };
}