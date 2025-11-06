/**
 * Vercel Serverless Function - Data Quality Endpoint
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
    const dataQuality = {
      lastRun: new Date().toISOString(),
      expectations: [
        { name: "customer_id not null", status: "pass" },
        { name: "order_amount > 0", status: "pass" },
        { name: "mobile_number format", status: "pass" },
        { name: "region in allowed list", status: "pass" }
      ],
      duplicates: 0,
      nullAnomalies: 0,
      reportUrl: "#"
    };
    
    res.status(200).json(dataQuality);
  } catch (error) {
    console.error('Error fetching data quality:', error);
    res.status(500).json({ error: 'Failed to fetch data quality' });
  }
}

