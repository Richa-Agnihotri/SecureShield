import React, { useState } from 'react';
import { Sliders, ShieldCheck, FileSpreadsheet, Lock, Sparkles, Send, Check } from 'lucide-react';

export default function SOCControl({ recentScans, onOverrideSubmit }) {
  const [selectedScanId, setSelectedScanId] = useState(recentScans[0]?.id || '');
  const [newScore, setNewScore] = useState(recentScans[0]?.phantomScore || 50);
  const [newBand, setNewBand] = useState(recentScans[0]?.riskBand || 'MEDIUM THREAT');
  const [analystNote, setAnalystNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Policy Settings States
  const [policies, setPolicies] = useState({
    autoQuarantine: true,
    whatsappIntercept: true,
    emailAutoScan: true,
    rbiAuditLogging: true
  });

  const handleScanChange = (e) => {
    const id = e.target.value;
    setSelectedScanId(id);
    const scan = recentScans.find(s => s.id === id);
    if (scan) {
      setNewScore(scan.phantomScore);
      setNewBand(scan.riskBand);
    }
  };

  const handleScoreSliderChange = (e) => {
    const score = parseInt(e.target.value, 10);
    setNewScore(score);
    // Auto-update threat band based on score for convenience
    if (score >= 80) setNewBand('CRITICAL THREAT');
    else if (score >= 50) setNewBand('HIGH THREAT');
    else if (score >= 20) setNewBand('MEDIUM THREAT');
    else setNewBand('LOW RISK');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedScanId) return;

    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      const response = await fetch('/api/override', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedScanId,
          newScore,
          newBand,
          analystNote
        })
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setAnalystNote('');
        if (onOverrideSubmit) {
          onOverrideSubmit();
        }
        setTimeout(() => setSubmitSuccess(false), 3000);
      } else {
        alert("Error executing override request.");
      }
    } catch (err) {
      console.error(err);
      alert("Error contacting security server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePolicy = (key) => {
    setPolicies(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const exportRBIReport = () => {
    const report = {
      framework: "RBI Cybersecurity Framework 2021",
      auditTimestamp: new Date().toISOString(),
      consortiumActive: true,
      activeRules: policies,
      anonymizedLogs: recentScans.map(s => ({
        hash_md5: s.md5,
        derivedScore: s.phantomScore,
        derivedBand: s.riskBand,
        analystAction: s.analystOverride ? "Overridden" : "Automated Approval",
        overrideNotes: s.analystOverride?.note || "N/A"
      }))
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `rbi_csf_audit_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
      
      {/* 1. Human-in-the-Loop Override Panel */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontFamily: 'var(--font-cyber)', fontSize: '0.95rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-glow)', paddingBottom: '10px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sliders size={18} style={{ color: 'var(--color-cyan)' }} />
          HUMAN-IN-THE-LOOP OVERRIDE
        </h3>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Target Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Select Target scan to override:</label>
            <select 
              className="cyber-input" 
              value={selectedScanId} 
              onChange={handleScanChange}
              style={{ width: '100%', cursor: 'pointer' }}
            >
              <option value="">-- Choose active scan --</option>
              {recentScans.map(scan => (
                <option key={scan.id} value={scan.id}>
                  {scan.name} (Current: {scan.phantomScore}/100)
                </option>
              ))}
            </select>
          </div>

          {selectedScanId && (
            <>
              {/* Score slider */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Adjust Phantom Score:</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-cyan)', fontWeight: 'bold' }}>{newScore} / 100</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={newScore} 
                  onChange={handleScoreSliderChange}
                  style={{ width: '100%', accentColor: 'var(--color-cyan)' }}
                />
              </div>

              {/* Band Override */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Adjust Threat Band classification:</label>
                <select 
                  className="cyber-input" 
                  value={newBand} 
                  onChange={(e) => setNewBand(e.target.value)}
                  style={{ width: '100%' }}
                >
                  <option value="CRITICAL THREAT">CRITICAL THREAT</option>
                  <option value="HIGH THREAT">HIGH THREAT</option>
                  <option value="MEDIUM THREAT">MEDIUM THREAT</option>
                  <option value="LOW RISK">LOW RISK</option>
                </select>
              </div>

              {/* Analyst Note */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Reasoning & Override Notes:</label>
                <textarea 
                  className="cyber-input" 
                  rows="3" 
                  placeholder="Explain why this behavioral score is being overridden by SOC oversight..."
                  value={analystNote}
                  onChange={(e) => setAnalystNote(e.target.value)}
                  required
                  style={{ width: '100%', resize: 'none', fontFamily: 'var(--font-sans)' }}
                />
              </div>

              {/* Action Buttons */}
              <button 
                type="submit" 
                className="cyber-btn"
                disabled={isSubmitting}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px' }}
              >
                {isSubmitting ? (
                  <span>TRANSMITTING OVERRIDE...</span>
                ) : submitSuccess ? (
                  <>
                    <Check size={16} style={{ color: 'var(--color-green)' }} />
                    <span style={{ color: 'var(--color-green)' }}>OVERRIDE APPLIED SUCCESS</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>APPLY ANALYST OVERRIDE</span>
                  </>
                )}
              </button>
            </>
          )}

        </form>
      </div>

      {/* 2. Automated Action Policies & Regulatory Audits */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Security policies */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontFamily: 'var(--font-cyber)', fontSize: '0.95rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-glow)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lock size={18} style={{ color: 'var(--color-cyan)' }} />
            Consortium Policies
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Quarantine on Critical score (&gt;80)</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Auto-isolate device on banking network</div>
              </div>
              <input 
                type="checkbox" 
                checked={policies.autoQuarantine} 
                onChange={() => togglePolicy('autoQuarantine')}
                style={{ width: '16px', height: '16px', accentColor: 'var(--color-cyan)' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px' }}>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>WhatsApp/SMS Report Link Intercept</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Auto-fetch APK from submitted chat URLs</div>
              </div>
              <input 
                type="checkbox" 
                checked={policies.whatsappIntercept} 
                onChange={() => togglePolicy('whatsappIntercept')}
                style={{ width: '16px', height: '16px', accentColor: 'var(--color-cyan)' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px' }}>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Bank Email Gateway Intercept</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Auto-intercept mail attachments & scan</div>
              </div>
              <input 
                type="checkbox" 
                checked={policies.emailAutoScan} 
                onChange={() => togglePolicy('emailAutoScan')}
                style={{ width: '16px', height: '16px', accentColor: 'var(--color-cyan)' }}
              />
            </div>

          </div>
        </div>

        {/* Audit Report Export */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontFamily: 'var(--font-cyber)', fontSize: '0.95rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-glow)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileSpreadsheet size={18} style={{ color: 'var(--color-cyan)' }} />
            REGULATORY AUDIT REPORTING
          </h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            Generate structured JSON files mapping composite risk assessments to RBI (Reserve Bank of India) Cybersecurity Framework audits.
          </p>
          
          <button 
            onClick={exportRBIReport}
            className="cyber-btn"
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px' }}
          >
            <Sparkles size={14} style={{ color: 'var(--color-green)' }} />
            <span>EXPORT RBI CSF AUDIT LOGS</span>
          </button>
        </div>

      </div>

    </div>
  );
}
