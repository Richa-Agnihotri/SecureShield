const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const path = require('path');
const SAMPLE_APKS = require('./sample_apks');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// In-memory list of recent scans to simulate active state
let recentScans = [
  { ...SAMPLE_APKS['sbi-care-pay'], timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
  { ...SAMPLE_APKS['instatracker'], timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
  { ...SAMPLE_APKS['whatsapp-plus'], timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
  { ...SAMPLE_APKS['pdf-reader'], timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString() }
];

// System performance statistics
const dashboardStats = {
  totalAnalyzed: 1482,
  criticalThreats: 248,
  highThreats: 184,
  mediumThreats: 120,
  lowRisk: 930,
  simulatedAccuracy: 97.3,
  avgTurnaround: "3m 42s",
  accuracyTrend: [
    { month: "M1", ssa: 81.2, ml: 70.4, av: 58.1 },
    { month: "M2", ssa: 83.5, ml: 71.0, av: 58.0 },
    { month: "M3", ssa: 85.0, ml: 71.5, av: 59.2 },
    { month: "M4", ssa: 87.2, ml: 73.1, av: 58.9 },
    { month: "M5", ssa: 89.6, ml: 74.0, av: 60.1 },
    { month: "M6", ssa: 91.1, ml: 73.8, av: 59.8 },
    { month: "M7", ssa: 92.4, ml: 75.2, av: 61.2 },
    { month: "M8", ssa: 93.8, ml: 76.0, av: 60.9 },
    { month: "M9", ssa: 94.9, ml: 77.1, av: 62.0 },
    { month: "M10", ssa: 95.8, ml: 76.8, av: 61.8 },
    { month: "M11", ssa: 96.5, ml: 77.4, av: 62.5 },
    { month: "M12", ssa: 97.3, ml: 78.1, av: 62.9 }
  ]
};

// API Endpoints

// 1. Get dashboard statistics
app.get('/api/stats', (req, res) => {
  res.json({
    ...dashboardStats,
    recentScans: recentScans.map(s => ({
      id: s.id,
      name: s.name,
      packageName: s.packageName,
      phantomScore: s.phantomScore,
      riskBand: s.riskBand,
      timestamp: s.timestamp
    }))
  });
});

// 2. Get details for a specific sample
app.get('/api/sample/:id', (req, res) => {
  const sample = SAMPLE_APKS[req.params.id] || recentScans.find(s => s.id === req.params.id);
  if (!sample) {
    return res.status(404).json({ error: "Sample not found" });
  }
  res.json(sample);
});

// 3. Get all samples (for selectors)
app.get('/api/samples', (req, res) => {
  const list = Object.keys(SAMPLE_APKS).map(key => ({
    id: key,
    name: SAMPLE_APKS[key].name,
    phantomScore: SAMPLE_APKS[key].phantomScore,
    riskBand: SAMPLE_APKS[key].riskBand
  }));
  res.json(list);
});

// 4. Override score (SOC Analyst tool)
app.post('/api/override', (req, res) => {
  const { id, newScore, newBand, analystNote } = req.body;
  const scanIndex = recentScans.findIndex(s => s.id === id);
  
  if (scanIndex === -1) {
    return res.status(404).json({ error: "Scan record not found" });
  }

  // Update in recent scans list
  recentScans[scanIndex] = {
    ...recentScans[scanIndex],
    phantomScore: parseInt(newScore, 10),
    riskBand: newBand,
    analystOverride: {
      timestamp: new Date().toISOString(),
      originalScore: recentScans[scanIndex].phantomScore,
      originalBand: recentScans[scanIndex].riskBand,
      note: analystNote
    }
  };

  res.json({ success: true, updatedScan: recentScans[scanIndex] });
});

// 5. Ingestion and Swarm Streaming (SSE)
app.get('/api/analyze-stream', (req, res) => {
  const id = req.query.id || 'sbi-care-pay';
  let targetApk = SAMPLE_APKS[id];

  // If it's a custom uploaded app, simulate parsing it
  if (req.query.customName) {
    const name = req.query.customName;
    const size = req.query.customSize || '14.5 MB';
    const isMalicious = name.toLowerCase().includes('bank') || name.toLowerCase().includes('pay') || name.toLowerCase().includes('mod') || Math.random() > 0.5;
    
    // Pick SBI template or InstaTracker template depending on name, or PDFReader for clean
    let baseTemplate = SAMPLE_APKS['pdf-reader'];
    if (name.toLowerCase().includes('bank') || name.toLowerCase().includes('pay')) {
      baseTemplate = SAMPLE_APKS['sbi-care-pay'];
    } else if (name.toLowerCase().includes('tracker') || name.toLowerCase().includes('spy')) {
      baseTemplate = SAMPLE_APKS['instatracker'];
    } else if (isMalicious) {
      baseTemplate = SAMPLE_APKS['whatsapp-plus'];
    }

    targetApk = {
      ...baseTemplate,
      id: 'custom-' + Date.now(),
      name: name,
      packageName: 'com.upload.' + name.toLowerCase().replace(/[^a-z0-9]/g, '.'),
      size: size,
      md5: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      timestamp: new Date().toISOString()
    };
  }

  // Configure response headers for SSE
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*'
  });

  const logs = targetApk.swarmLogs;
  let currentLogIdx = 0;

  // Stream each agent log with a delay to show real-time analysis progression
  const intervalId = setInterval(() => {
    if (currentLogIdx < logs.length) {
      const currentAgentLog = logs[currentLogIdx];
      
      // 1. Send processing event
      res.write(`data: ${JSON.stringify({
        event: 'agent_start',
        agent: currentAgentLog.agent,
        title: currentAgentLog.title,
        timestamp: new Date().toISOString()
      })}\n\n`);

      // 2. Wait slightly and send completion event
      setTimeout(() => {
        res.write(`data: ${JSON.stringify({
          event: 'agent_done',
          agent: currentAgentLog.agent,
          title: currentAgentLog.title,
          message: currentAgentLog.message,
          timestamp: new Date().toISOString()
        })}\n\n`);
        
        currentLogIdx++;
      }, 300);

    } else {
      // Stream is complete, send final payload
      res.write(`data: ${JSON.stringify({
        event: 'complete',
        result: targetApk
      })}\n\n`);
      
      // Save custom scans to recent scans lists
      if (!recentScans.some(s => s.id === targetApk.id)) {
        recentScans.unshift(targetApk);
        if (recentScans.length > 10) {
          recentScans.pop();
        }
      }

      clearInterval(intervalId);
      res.end();
    }
  }, 900);

  // Clean up if connection closed by client
  req.on('close', () => {
    clearInterval(intervalId);
    res.end();
  });
});

// 6. Live G1 + G2 Strand Analysis via Python subprocess
// POST /api/strands  body: { apkPath: string, apiKey?: string }
app.post('/api/strands', (req, res) => {
  const { apkPath, apiKey } = req.body;
  if (!apkPath) {
    return res.status(400).json({ error: 'apkPath is required' });
  }

  const args = [path.join(__dirname, 'strand_runner.py'), apkPath];
  if (apiKey) args.push(apiKey);

  const py = spawn('python', args, { cwd: __dirname });
  let stdout = '';
  let stderr = '';

  py.stdout.on('data', (data) => { stdout += data.toString(); });
  py.stderr.on('data', (data) => { stderr += data.toString(); });

  py.on('close', (code) => {
    if (code !== 0) {
      console.error('[strand_runner] stderr:', stderr);
      return res.status(500).json({ error: 'Strand analysis failed', detail: stderr.slice(0, 500) });
    }
    try {
      // Python may emit warnings before JSON — grab from first '{'
      const jsonStart = stdout.indexOf('{');
      const parsed = JSON.parse(stdout.slice(jsonStart));
      res.json(parsed);
    } catch (e) {
      res.status(500).json({ error: 'Failed to parse strand output', raw: stdout.slice(0, 500) });
    }
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`SecureStrand AI Backend running on http://localhost:${PORT}`);
});
