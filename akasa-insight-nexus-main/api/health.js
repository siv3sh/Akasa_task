/**
 * Vercel Serverless Function - Health Check
 */

export default function handler(req, res) {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString() 
  });
}

