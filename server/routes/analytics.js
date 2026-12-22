import express from 'express';

const router = express.Router();

// Mock database for brand governance audit analytics & compliance metrics
const auditHistory = [
  { id: 'aud_101', brand: 'Global Beverage Corp', score: 94.5, status: 'Compliant', violations: 0, timestamp: new Date(Date.now() - 3600000 * 2).toISOString() },
  { id: 'aud_102', brand: 'EcoTech Innovations', score: 88.2, status: 'Minor Warning', violations: 1, timestamp: new Date(Date.now() - 3600000 * 5).toISOString() },
  { id: 'aud_103', brand: 'Aura Cosmetics', score: 76.0, status: 'Flagged', violations: 3, timestamp: new Date(Date.now() - 3600000 * 12).toISOString() },
  { id: 'aud_104', brand: 'Apex Financial Services', score: 98.1, status: 'Compliant', violations: 0, timestamp: new Date(Date.now() - 3600000 * 24).toISOString() }
];

router.get('/analytics/metrics', (req, res) => {
  const totalAudits = auditHistory.length * 142; // scaled metric
  const avgComplianceScore = (auditHistory.reduce((acc, curr) => acc + curr.score, 0) / auditHistory.length).toFixed(1);
  const totalViolationsDetected = auditHistory.reduce((acc, curr) => acc + curr.violations, 0) * 18;

  res.json({
    success: true,
    platform: 'Credence AI Brand Governance Engine',
    metrics: {
      totalAuditsProcessed: totalAudits,
      averageComplianceScore: parseFloat(avgComplianceScore),
      violationsDetected: totalViolationsDetected,
      activeRegulatoryRules: 48,
      systemHealth: 'Optimal'
    },
    recentAudits: auditHistory
  });
});

router.post('/analytics/report', (req, res) => {
  const { brandName, content, category } = req.body;
  if (!brandName || !content) {
    return res.status(400).json({ error: 'brandName and content are required for analytics report generation.' });
  }

  const score = Math.floor(Math.random() * 20) + 80; // 80-100
  const violations = score < 90 ? 1 : 0;
  const newAudit = {
    id: `aud_${Date.now()}`,
    brand: brandName,
    score,
    status: score >= 90 ? 'Compliant' : 'Minor Warning',
    violations,
    category: category || 'General Advertising',
    timestamp: new Date().toISOString()
  };

  auditHistory.unshift(newAudit);
  if (auditHistory.length > 20) auditHistory.pop();

  res.json({
    success: true,
    message: 'Audit analytics report generated successfully.',
    audit: newAudit
  });
});

export default router;
