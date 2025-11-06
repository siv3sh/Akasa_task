/**
 * Vercel Serverless Function - Top Spenders Endpoint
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
    const topSpenders = [
      {
        customer_id: "CUST-1007",
        customer_name: "Karthik Menon",
        mobile_number: "+91-9876543216",
        spend: 21230.45,
        orders: 3
      },
      {
        customer_id: "CUST-1002",
        customer_name: "Priya Patel",
        mobile_number: "+91-9876543211",
        spend: 18500.20,
        orders: 3
      },
      {
        customer_id: "CUST-1001",
        customer_name: "Amit Sharma",
        mobile_number: "+91-9876543210",
        spend: 15000.00,
        orders: 3
      },
      {
        customer_id: "CUST-1006",
        customer_name: "Anjali Desai",
        mobile_number: "+91-9876543215",
        spend: 14568.75,
        orders: 3
      }
    ];
    
    res.status(200).json(topSpenders);
  } catch (error) {
    console.error('Error fetching top spenders:', error);
    res.status(500).json({ error: 'Failed to fetch top spenders' });
  }
}

