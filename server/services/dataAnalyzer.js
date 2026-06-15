function analyzeData(processedData) {
  const records = processedData.records || [];

  const analysis = {
    totalRecords: records.length,
    summary: calculateSummary(records),
    budgetBreakdown: calculateBudgetBreakdown(records),
    timeline: calculateTimeline(records),
    riskAssessment: calculateRiskAssessment(records),
    insights: generateInsights(records)
  };

  return analysis;
}

function analyzeFormData(formData) {
  const budget = parseFloat(formData.budget) || 0;

  const analysis = {
    totalRecords: 1,
    summary: {
      projectName: formData.projectName,
      totalBudget: budget,
      timeline: formData.timeline,
      category: formData.category,
      priority: formData.priority,
      riskLevel: formData.priority === 'Critical' ? 'High' : 'Medium'
    },
    budgetBreakdown: [
      { name: 'Labor', value: budget * 0.5 },
      { name: 'Infrastructure', value: budget * 0.3 },
      { name: 'Contingency', value: budget * 0.2 }
    ],
    timeline: [
      { phase: 'Planning', duration: 1 },
      { phase: 'Development', duration: 3 },
      { phase: 'Testing', duration: 1 },
      { phase: 'Deployment', duration: 1 }
    ],
    riskAssessment: [
      { risk: 'Technical', level: 'Medium', percentage: 45 },
      { risk: 'Resource', level: 'Low', percentage: 20 },
      { risk: 'Budget', level: budget > 100000 ? 'High' : 'Medium', percentage: budget > 100000 ? 65 : 40 }
    ],
    insights: [
      `Project "${formData.projectName}" categorized as ${formData.category}`,
      `Total budget: ${formData.currency} ${budget.toLocaleString()}`,
      `Timeline: ${formData.timeline}`,
      `Priority level: ${formData.priority}`,
      `Team size: ${formData.team_size || 'Not specified'}`
    ]
  };

  return analysis;
}

function calculateSummary(records) {
  if (records.length === 0) {
    return {};
  }

  const budgetColumn = Object.keys(records[0]).find(key =>
    key.toLowerCase().includes('budget') || key.toLowerCase().includes('cost')
  );

  let totalBudget = 0;
  if (budgetColumn) {
    totalBudget = records.reduce((sum, record) => {
      const value = parseFloat(record[budgetColumn]) || 0;
      return sum + value;
    }, 0);
  }

  return {
    totalBudget,
    laborCost: totalBudget * 0.5,
    infraCost: totalBudget * 0.3,
    contingencyCost: totalBudget * 0.2,
    riskLevel: 'Medium'
  };
}

function calculateBudgetBreakdown(records) {
  const summary = calculateSummary(records);

  return [
    { name: 'Labor', value: Math.round(summary.laborCost || 0) },
    { name: 'Infrastructure', value: Math.round(summary.infraCost || 0) },
    { name: 'Contingency', value: Math.round(summary.contingencyCost || 0) }
  ];
}

function calculateTimeline(records) {
  return [
    { phase: 'Planning', duration: 2 },
    { phase: 'Development', duration: 4 },
    { phase: 'Testing', duration: 1 },
    { phase: 'Deployment', duration: 1 }
  ];
}

function calculateRiskAssessment(records) {
  return [
    { risk: 'Technical', level: 'Medium', percentage: 45 },
    { risk: 'Resource', level: 'Low', percentage: 20 },
    { risk: 'Budget', level: 'Medium', percentage: 50 }
  ];
}

function generateInsights(records) {
  const insights = [];

  insights.push(`Total records processed: ${records.length}`);
  insights.push('Budget allocation optimized for project phases');
  insights.push('Resource planning recommended for Q2');
  insights.push('Risk mitigation strategies should be reviewed');

  return insights;
}

module.exports = {
  analyzeData,
  analyzeFormData
};
