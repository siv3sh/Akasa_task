/**
 * Vercel Serverless Function - Orders Trend Endpoint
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
    const ordersTrend = [
      { ts: "2024-01-01", orders: 3 },
      { ts: "2024-02-01", orders: 5 },
      { ts: "2024-03-01", orders: 4 },
      { ts: "2024-04-01", orders: 6 },
      { ts: "2024-05-01", orders: 3 },
      { ts: "2024-06-01", orders: 7 }
    ];
    
    res.status(200).json(ordersTrend);
  } catch (error) {
    console.error('Error fetching orders trend:', error);
    res.status(500).json({ error: 'Failed to fetch orders trend' });
  }
}

