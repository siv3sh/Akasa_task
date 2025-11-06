/**
 * Vercel Serverless Function - Regional Revenue Endpoint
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
    const regionalRevenue = [
      { region: "North", revenue: 45230.50, orders: 8 },
      { region: "South", revenue: 59735.84, orders: 10 },
      { region: "East", revenue: 38942.23, orders: 6 },
      { region: "West", revenue: 33068.17, orders: 7 }
    ];
    
    res.status(200).json(regionalRevenue);
  } catch (error) {
    console.error('Error fetching regional revenue:', error);
    res.status(500).json({ error: 'Failed to fetch regional revenue' });
  }
}

