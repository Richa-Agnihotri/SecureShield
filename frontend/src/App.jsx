import React, { useState, useEffect } from 'react';
import { Shield, ShieldAlert, Cpu, Network, FileText, Sliders, Activity, Bell } from 'lucide-react';
import DashboardOverview from './components/DashboardOverview';
import SwarmPipeline from './components/SwarmPipeline';
import ThreatDossier from './components/ThreatDossier';
import FederatedAtlas from './components/FederatedAtlas';
import SOCControl from './components/SOCControl';
import StrandAnalysis from './components/StrandAnalysis';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({
    totalAnalyzed: 1482,
    criticalThreats: 248,
    highThreats: 184,
    mediumThreats: 120,
    lowRisk: 930,
    simulatedAccuracy: 97.3,
    avgTurnaround: "3m 42s",
    recentScans: []
  });
  const [samples, setSamples] = useState([]);
  const [selectedSampleData, setSelectedSampleData] = useState(null);
  
  // Pipeline streaming states
  const [analyzing, setAnalyzing] = useState(false);
  const [currentApkName, setCurrentApkName] = useState('');
  const [activeAgent, setActiveAgent] = useState('');
  const [completedAgents, setCompletedAgents] = useState([]);
  const [streamLogs, setStreamLogs] = useState([]);

  // Fetch initial stats and sample lists
  useEffect(() => {
    fetchStats();
    fetchSamples();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  const fetchSamples = async () => {
    try {
      const res = await fetch('/api/samples');
      if (res.ok) {
        const data = await res.json();
        setSamples(data);
      }
    } catch (err) {
      console.error("Error fetching samples:", err);
    }
  };

  // Run the Server-Sent Events stream for agent processing simulation
  const runAnalysisStream = (sampleId = '', customName = '', customSize = '') => {
    setAnalyzing(true);
    setCompletedAgents([]);
    setActiveAgent('');
    setStreamLogs([]);
    setSelectedSampleData(null);
    setActiveTab('swarm');

    let url = '/api/analyze-stream';
    if (sampleId) {
      url += `?id=${sampleId}`;
      const sample = samples.find(s => s.id === sampleId);
      setCurrentApkName(sample ? sample.name : sampleId);
    } else if (customName) {
      url += `?customName=${encodeURIComponent(customName)}&customSize=${encodeURIComponent(customSize)}`;
      setCurrentApkName(customName);
    }

    const eventSource = new EventSource(url);

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.event === 'agent_start') {
        setActiveAgent(data.agent);
        setStreamLogs(prev => [
          ...prev, 
          { agent: data.agent, title: data.title, status: 'processing', timestamp: data.timestamp, message: 'Loading model & reasoning vectors...' }
        ]);
      } else if (data.event === 'agent_done') {
        setCompletedAgents(prev => [...prev, data.agent]);
        setStreamLogs(prev => {
          // Replace processing log with done log
          const newLogs = [...prev];
          const idx = newLogs.findIndex(l => l.agent === data.agent && l.status === 'processing');
          if (idx !== -1) {
            newLogs[idx] = { agent: data.agent, title: data.title, status: 'complete', timestamp: data.timestamp, message: data.message };
          } else {
            newLogs.push({ agent: data.agent, title: data.title, status: 'complete', timestamp: data.timestamp, message: data.message });
          }
          return newLogs;
        });
      } else if (data.event === 'complete') {
        eventSource.close();
        setSelectedSampleData(data.result);
        setAnalyzing(false);
        setActiveAgent('');
        
        // Refresh recent scans and statistics
        fetchStats();

        // Redirect to Dossier after a small delay so user sees last agent complete
        setTimeout(() => {
          setActiveTab('dossier');
        }, 1200);
      }
    };

    eventSource.onerror = (err) => {
      console.error("SSE Connection error:", err);
      eventSource.close();
      setAnalyzing(false);
      alert("Lost secure link connection to analysis server.");
    };
  };

  const handleSelectSample = (id) => {
    runAnalysisStream(id);
  };

  const handleUploadSimulate = (name, size) => {
    runAnalysisStream('', name, size);
  };

  const handleOverrideApplied = () => {
    fetchStats();
    // Refresh selected sample detail if open
    if (selectedSampleData) {
      fetch(`/api/sample/${selectedSampleData.id}`)
        .then(res => res.json())
        .then(data => setSelectedSampleData(data))
        .catch(console.error);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div className="scanlines"></div>
      
      {/* 1. Header Banner */}
      <header className="glass-panel" style={{ 
        padding: '16px 24px', 
        margin: '16px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        borderBottom: '1px solid var(--border-glow)',
        borderRadius: '8px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'rgba(0, 240, 255, 0.1)', padding: '8px', borderRadius: '6px', display: 'flex', alignItems: 'center' }}>
            <Shield size={24} className="glow-text-cyan" style={{ color: 'var(--color-cyan)', filter: 'drop-shadow(0 0 4px var(--color-cyan))' }} />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-cyber)', fontSize: '1.2rem', fontWeight: '900', letterSpacing: '2px', color: 'var(--text-primary)' }}>
              SECURESTRAND <span style={{ color: 'var(--color-cyan)' }}>AI</span>
            </h1>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Behavioral DNA Fingerprinting System for Fraudulent APK Detection
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Status indicators */}
          <div style={{ display: 'flex', gap: '14px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
            <span style={{ color: 'var(--color-green)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '6px', height: '6px', background: 'var(--color-green)', borderRadius: '50%' }}></span> CONSORTIUM LINKED
            </span>
            <span style={{ color: 'var(--color-cyan)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Activity size={12} /> ATLAS SYNCED
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-tertiary)', padding: '6px 12px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <Bell size={14} style={{ color: 'var(--text-secondary)' }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>11 AGENTS ACTIVE</span>
          </div>
        </div>
      </header>

      {/* 2. Primary Navigation Tabs */}
      <div style={{ padding: '0 16px', display: 'flex', gap: '10px' }}>
        <button 
          className={`cyber-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          DASHBOARD
        </button>
        <button 
          className={`cyber-btn ${activeTab === 'swarm' ? 'active' : ''}`}
          onClick={() => setActiveTab('swarm')}
          disabled={!currentApkName}
          style={{ opacity: !currentApkName ? 0.5 : 1 }}
        >
          SWARM PIPELINE {analyzing && "*(RUNNING)*"}
        </button>
        <button 
          className={`cyber-btn ${activeTab === 'dossier' ? 'active' : ''}`}
          onClick={() => setActiveTab('dossier')}
          disabled={!selectedSampleData}
          style={{ opacity: !selectedSampleData ? 0.5 : 1 }}
        >
          THREAT DOSSIER
        </button>
        <button 
          className={`cyber-btn ${activeTab === 'atlas' ? 'active' : ''}`}
          onClick={() => setActiveTab('atlas')}
          disabled={!selectedSampleData}
          style={{ opacity: !selectedSampleData ? 0.5 : 1 }}
        >
          FEDERATED ATLAS
        </button>
        <button 
          className={`cyber-btn ${activeTab === 'soc' ? 'active' : ''}`}
          onClick={() => setActiveTab('soc')}
        >
          SOC CONTROL
        </button>
        <button 
          className={`cyber-btn ${activeTab === 'strands' ? 'active' : ''}`}
          onClick={() => setActiveTab('strands')}
        >
          🧬 G1-G6 LIVE
        </button>
      </div>

      {/* 3. Tab content viewport */}
      <main style={{ flexGrow: 1, padding: '16px', overflowY: 'auto' }}>
        
        {activeTab === 'dashboard' && (
          <DashboardOverview 
            stats={stats} 
            samples={samples} 
            onSelectSample={handleSelectSample}
            onUploadSimulate={handleUploadSimulate}
          />
        )}

        {activeTab === 'swarm' && (
          <SwarmPipeline 
            activeAgent={activeAgent} 
            completedAgents={completedAgents} 
            logs={streamLogs}
            currentApkName={currentApkName}
          />
        )}

        {activeTab === 'dossier' && (
          <ThreatDossier result={selectedSampleData} />
        )}

        {activeTab === 'atlas' && (
          <FederatedAtlas result={selectedSampleData} />
        )}

        {activeTab === 'soc' && (
          <SOCControl 
            recentScans={stats.recentScans} 
            onOverrideSubmit={handleOverrideApplied}
          />
        )}

        {activeTab === 'strands' && (
          <StrandAnalysis sampleId={selectedSampleData?.id} />
        )}

      </main>

      {/* Footer */}
      <footer style={{ 
        padding: '12px 24px', 
        fontSize: '0.7rem', 
        color: 'var(--text-muted)', 
        borderTop: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'var(--bg-secondary)'
      }}>
        <span>SecureStrand AI Swarm Intelligence Cybersecurity Platform</span>
        <span>Version 2.0.4 - Reserve Bank of India Framework 2021 & DPDP 2023 Compliant</span>
      </footer>
    </div>
  );
}
