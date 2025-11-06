/**
 * Vercel Serverless Function - Customers Endpoint
 * Returns customer data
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
    const customers = {
      rows: [
        {
          customer_id: "1",
          customer_name: "Amit Sharma",
          mobile_number: "9876543210",
          region: "North",
          total_orders: 3,
          lifetime_spend: 15000,
          last_order_at: new Date().toISOString(),
          is_repeat: true
        },
        {
          customer_id: "2",
          customer_name: "Priya Patel",
          mobile_number: "9876543211",
          region: "West",
          total_orders: 3,
          lifetime_spend: 18500,
          last_order_at: new Date().toISOString(),
          is_repeat: true
        },
        {
          customer_id: "6",
          customer_name: "Anjali Desai",
          mobile_number: "9876543215",
          region: "West",
          total_orders: 3,
          lifetime_spend: 14568,
          last_order_at: new Date().toISOString(),
          is_repeat: true
        },
        {
          customer_id: "7",
          customer_name: "Karthik Menon",
          mobile_number: "9876543216",
          region: "South",
          total_orders: 3,
          lifetime_spend: 21230,
          last_order_at: new Date().toISOString(),
          is_repeat: true
        }
      ],
      total: 4
    };
    
    res.status(200).json(customers);
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
}

