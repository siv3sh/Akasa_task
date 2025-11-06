/**
 * Vercel Serverless Function - KPIs Endpoint
 * Returns mock KPI data for the dashboard
 */

export default function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    // Mock KPI data (since we can't access file system easily in serverless)
    const kpis = {
      repeatCustomers: 4,
      monthlyOrders: [
        { month: "2024-01", count: 3 },
        { month: "2024-02", count: 5 },
        { month: "2024-03", count: 4 },
        { month: "2024-04", count: 6 },
        { month: "2024-05", count: 3 },
        { month: "2024-06", count: 7 }
      ],
      regionalRevenue: [
        { region: "North", revenue: 45230.50 },
        { region: "South", revenue: 59735.84 },
        { region: "East", revenue: 38942.23 },
        { region: "West", revenue: 33068.17 }
      ],
      topSpenders: []
    };
    
    res.status(200).json(kpis);
  } catch (error) {
    console.error('Error fetching KPIs:', error);
    res.status(500).json({ error: 'Failed to fetch KPIs' });
  }
}

