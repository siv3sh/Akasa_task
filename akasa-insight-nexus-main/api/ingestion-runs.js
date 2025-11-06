/**
 * Vercel Serverless Function - Ingestion Runs Endpoint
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
    const runs = [
      {
        id: "RUN-2001",
        started_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        duration_ms: 45000,
        status: "Succeeded",
        files: 2,
        rows: 28,
        logUrl: "#",
        rejectsUrl: undefined
      },
      {
        id: "RUN-2000",
        started_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        duration_ms: 38000,
        status: "Succeeded",
        files: 2,
        rows: 28,
        logUrl: "#",
        rejectsUrl: undefined
      }
    ];
    
    res.status(200).json({
      runs,
      total: runs.length
    });
  } catch (error) {
    console.error('Error fetching ingestion runs:', error);
    res.status(500).json({ error: 'Failed to fetch ingestion runs' });
  }
}

