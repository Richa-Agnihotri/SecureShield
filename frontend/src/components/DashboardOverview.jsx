import React, { useState } from 'react';
import { Shield, ShieldAlert, Cpu, UploadCloud, Clock, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export default function DashboardOverview({ stats, samples, onSelectSample, onUploadSimulate }) {
  const [dragOver, setDragOver] = useState(false);
  const [customFileName, setCustomFileName] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelected(files[0].name, files[0].size);
    }
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      handleFileSelected(files[0].name, files[0].size);
    }
  };

  const handleFileSelected = (name, sizeBytes) => {
    if (!name.endsWith('.apk')) {
      alert("Warning: SecureStrand AI expects .apk files for full behavioral DNA fingerprinting. Running simulation anyway.");
    }
    const sizeStr = (sizeBytes / (1024 * 1024)).toFixed(1) + ' MB';
    setIsUploading(true);
    setCustomFileName(name);
    
    // Simulate a brief upload progress before kicking off analysis stream
    setTimeout(() => {
      setIsUploading(false);
      onUploadSimulate(name, sizeStr);
    }, 1500);
  };

  const formatSize = (bytes) => {
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* 1. Header Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        <div className="glass-panel pulse-glow-cyan" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ background: 'rgba(0, 240, 255, 0.1)', padding: '12px', borderRadius: '8px' }}>
            <Cpu size={28} className="glow-text-cyan" style={{ color: 'var(--color-cyan)' }} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontFamily: 'var(--font-cyber)' }}>Total Scans</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>{stats.totalAnalyzed || 1482}</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ background: 'rgba(0, 255, 135, 0.1)', padding: '12px', borderRadius: '8px' }}>
            <CheckCircle2 size={28} style={{ color: 'var(--color-green)' }} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontFamily: 'var(--font-cyber)' }}>Detection Accuracy</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: 'var(--color-green)' }}>{stats.simulatedAccuracy || 97.3}%</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ background: 'rgba(255, 0, 85, 0.1)', padding: '12px', borderRadius: '8px' }}>
            <ShieldAlert size={28} style={{ color: 'var(--color-pink)' }} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontFamily: 'var(--font-cyber)' }}>Critical & High</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: 'var(--color-pink)' }}>
              {(stats.criticalThreats + stats.highThreats) || 432}
            </div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ background: 'rgba(255, 170, 0, 0.1)', padding: '12px', borderRadius: '8px' }}>
            <Clock size={28} style={{ color: 'var(--color-amber)' }} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontFamily: 'var(--font-cyber)' }}>Analysis Time</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>&lt; 4 min</div>
          </div>
        </div>
      </div>

      {/* 2. Upload / Ingestion Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '24px' }}>
        {/* Upload Zone */}
        <div className="glass-panel" style={{ padding: '30px', position: 'relative', overflow: 'hidden' }}>
          <div className="scanner-overlay"></div>
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            style={{
              border: `2px dashed ${dragOver ? 'var(--color-cyan)' : 'rgba(0, 240, 255, 0.25)'}`,
              borderRadius: '8px',
              padding: '40px 20px',
              textAlign: 'center',
              cursor: 'pointer',
              background: dragOver ? 'rgba(0, 240, 255, 0.05)' : 'rgba(8, 9, 13, 0.4)',
              transition: 'all 0.3s ease'
            }}
            onClick={() => document.getElementById('apk-file-input').click()}
          >
            <input 
              type="file" 
              id="apk-file-input" 
              accept=".apk" 
              style={{ display: 'none' }} 
              onChange={handleFileChange}
            />
            {isUploading ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                <Cpu size={48} className="glow-text-cyan" style={{ color: 'var(--color-cyan)', animation: 'spin 2s linear infinite' }} />
                <div style={{ fontFamily: 'var(--font-cyber)', color: 'var(--color-cyan)' }}>INGESTING {customFileName}...</div>
                <div style={{ width: '200px', height: '4px', background: 'var(--bg-tertiary)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div className="progress-bar-glow" style={{ width: '60%', height: '100%' }}></div>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                <UploadCloud size={52} style={{ color: 'var(--color-cyan)', filter: 'drop-shadow(0 0 8px rgba(0,240,255,0.4))' }} />
                <h3 style={{ fontFamily: 'var(--font-cyber)', fontSize: '1.1rem', letterSpacing: '0.5px' }}>INGEST NEW APK TARGET</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Drag & drop Android packages (.apk) or click to browse device
                </p>
                <div className="cyber-badge low" style={{ marginTop: '10px' }}>Zero-Trust Sandbox Sandbox Enabled</div>
              </div>
            )}
          </div>
        </div>

        {/* Threat Simulators Quick-Select */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontFamily: 'var(--font-cyber)', fontSize: '1rem', borderBottom: '1px solid var(--border-glow)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Shield size={18} style={{ color: 'var(--color-cyan)' }} />
            PRE-LOADED THREAT PROFILE SAMPLES
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Select a target profile to fire up the 11-Agent Swarm processing loop and inspect behavioral genome characteristics:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flexGrow: 1, justifyContent: 'center' }}>
            {samples.map((sample) => {
              let scoreColor = 'var(--color-green)';
              let badgeClass = 'cyber-badge low';
              if (sample.phantomScore >= 80) {
                scoreColor = 'var(--color-pink)';
                badgeClass = 'cyber-badge critical';
              } else if (sample.phantomScore >= 50) {
                scoreColor = 'var(--color-amber)';
                badgeClass = 'cyber-badge high';
              } else if (sample.phantomScore >= 20) {
                scoreColor = 'var(--color-purple)';
                badgeClass = 'cyber-badge medium';
              }

              return (
                <div 
                  key={sample.id}
                  onClick={() => onSelectSample(sample.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    borderRadius: '6px',
                    background: 'var(--bg-tertiary)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-cyan)';
                    e.currentTarget.style.background = 'rgba(0, 240, 255, 0.03)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.background = 'var(--bg-tertiary)';
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{sample.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Phantom Score Weighting</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className={badgeClass}>{sample.riskBand}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 'bold', color: scoreColor }}>{sample.phantomScore}/100</span>
                    <ArrowRight size={14} style={{ color: 'var(--text-secondary)' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Recent Scans Queue */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontFamily: 'var(--font-cyber)', fontSize: '1rem', borderBottom: '1px solid var(--border-glow)', paddingBottom: '12px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertTriangle size={18} style={{ color: 'var(--color-pink)' }} />
          RECENT SECURITY AUDIT QUEUE
        </h3>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', minWidth: '600px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: 'var(--text-secondary)', textAlign: 'left' }}>
                <th style={{ padding: '12px 8px' }}>TARGET APP</th>
                <th style={{ padding: '12px 8px' }}>PACKAGE IDENTIFIER</th>
                <th style={{ padding: '12px 8px' }}>PHANTOM RISK</th>
                <th style={{ padding: '12px 8px' }}>THREAT CLASSIFICATION</th>
                <th style={{ padding: '12px 8px' }}>TIMESTAMP</th>
                <th style={{ padding: '12px 8px', textAlign: 'right' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentScans && stats.recentScans.map((scan) => {
                let scoreColor = 'var(--color-green)';
                let badgeClass = 'cyber-badge low';
                
                if (scan.phantomScore >= 80) {
                  scoreColor = 'var(--color-pink)';
                  badgeClass = 'cyber-badge critical';
                } else if (scan.phantomScore >= 50) {
                  scoreColor = 'var(--color-amber)';
                  badgeClass = 'cyber-badge high';
                } else if (scan.phantomScore >= 20) {
                  scoreColor = 'var(--color-purple)';
                  badgeClass = 'cyber-badge medium';
                }

                return (
                  <tr key={scan.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', transition: 'background 0.2s' }}>
                    <td style={{ padding: '12px 8px', fontWeight: 'bold' }}>{scan.name}</td>
                    <td style={{ padding: '12px 8px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{scan.packageName}</td>
                    <td style={{ padding: '12px 8px', fontWeight: 'bold', color: scoreColor, fontFamily: 'var(--font-mono)' }}>{scan.phantomScore}/100</td>
                    <td style={{ padding: '12px 8px' }}>
                      <span className={badgeClass}>{scan.riskBand}</span>
                    </td>
                    <td style={{ padding: '12px 8px', color: 'var(--text-muted)' }}>{new Date(scan.timestamp).toLocaleString()}</td>
                    <td style={{ padding: '12px 8px', textAlign: 'right' }}>
                      <button 
                        className="cyber-btn"
                        style={{ padding: '4px 10px', fontSize: '0.7rem' }}
                        onClick={() => onSelectSample(scan.id)}
                      >
                        DOSSIER
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Styles for loader spin */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
