import React, { useState } from 'react';
import { Dna, GitBranch, AlertOctagon, CheckCircle2, Loader, ShieldAlert, BarChart2, MessageSquareWarning, Clock, Layers } from 'lucide-react';

const STRAND_META = {
  g1: {
    label: 'G1 — Semantic Opcode',
    agent: 'A-03 Semantic Oracle',
    color: 'var(--color-cyan)',
    icon: Dna,
    description: 'Intent-level reasoning over API call sequences in decompiled bytecode'
  },
  g2: {
    label: 'G2 — Permission Intent Graph',
    agent: 'A-04 Permission Graph AI',
    color: 'var(--color-purple)',
    icon: GitBranch,
    description: 'Causal graph analysis of dangerous permission combinations (networkx)'
  },
  g3: {
    label: 'G3 — Linguistic Social Engineering',
    agent: 'A-05 Phish Linguist',
    color: 'var(--color-amber)',
    icon: MessageSquareWarning,
    description: 'Lexicon + typosquat + LLM deception classifier on UI strings'
  },
  g4: {
    label: 'G4 — Network Behavior Helix',
    agent: 'A-06 Net Shadow',
    color: 'var(--color-cyan)',
    icon: BarChart2,
    description: 'URL extraction, domain entropy, hardcoded IPs & API analysis'
  },
  g5: {
    label: 'G5 — Temporal Execution Rhythm',
    agent: 'A-07 Chrono Bomb Detector',
    color: 'var(--color-amber)',
    icon: Clock,
    description: 'Static call-graph trigger API to sensitive sink proximity matching'
  },
  g6: {
    label: 'G6 — Supply Chain Lineage',
    agent: 'A-08 Lineage Tracer',
    color: 'var(--color-purple)',
    icon: Layers,
    description: 'Self-signed certificates, Jaccard codebase structure similarity'
  }
};

function ScoreArc({ score, color }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ - (circ * score) / 100;
  return (
    <svg width="90" height="90" viewBox="0 0 90 90">
      <circle cx="45" cy="45" r={r} fill="none" stroke="var(--bg-tertiary)" strokeWidth="7" />
      <circle
        cx="45" cy="45" r={r}
        fill="none" stroke={color} strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 1s ease' }}
      />
      <text x="45" y="49" textAnchor="middle" fill={color}
        style={{ fontFamily: 'var(--font-cyber)', fontSize: '18px', fontWeight: 900 }}>
        {score}
      </text>
    </svg>
  );
}

function EvidenceList({ evidence }) {
  if (!evidence?.length) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '8px' }}>
      {evidence.map((e, i) => (
        <div key={i} style={{
          display: 'flex', gap: '8px', fontSize: '0.75rem',
          background: 'rgba(255,255,255,0.02)', padding: '8px 10px',
          borderRadius: '6px', border: '1px solid rgba(255,255,255,0.04)'
        }}>
          <AlertOctagon size={13} style={{ color: 'var(--color-pink)', flexShrink: 0, marginTop: 1 }} />
          <span style={{ color: 'var(--text-primary)', lineHeight: 1.4 }}>{e}</span>
        </div>
      ))}
    </div>
  );
}

function StrandCard({ strandKey, data }) {
  const meta = STRAND_META[strandKey];
  const Icon = meta.icon;
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ background: `rgba(${strandKey === 'g1' ? '0,240,255' : '174,0,255'},0.1)`, padding: '8px', borderRadius: '8px' }}>
            <Icon size={22} style={{ color: meta.color }} />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-cyber)', fontSize: '0.85rem', color: meta.color }}>{meta.label}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{meta.agent}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '2px', maxWidth: '260px' }}>{meta.description}</div>
          </div>
        </div>
        <ScoreArc score={data.score} color={
          data.score >= 75 ? 'var(--color-pink)'
            : data.score >= 45 ? 'var(--color-amber)'
            : 'var(--color-green)'
        } />
      </div>

      <EvidenceList evidence={data.evidence} />

      {/* Raw features collapsible */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="cyber-btn"
        style={{ fontSize: '0.7rem', padding: '5px 10px', width: 'fit-content' }}
      >
        {expanded ? 'HIDE' : 'SHOW'} RAW FEATURES
      </button>

      {expanded && (
        <pre style={{
          background: 'var(--bg-primary)',
          border: '1px solid rgba(255,255,255,0.04)',
          padding: '12px', borderRadius: '6px',
          fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
          overflowX: 'auto', color: '#abb2bf', lineHeight: 1.5,
          maxHeight: '260px', overflowY: 'auto'
        }}>
          <code>{JSON.stringify(data.raw_features, null, 2)}</code>
        </pre>
      )}
    </div>
  );
}

export default function StrandAnalysis({ sampleId }) {
  const [apkPath, setApkPath] = useState('dummy_path.apk');
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleRun = async () => {
    setLoading(true);
    setResult(null);
    setError('');

    try {
      const res = await fetch('/api/strands', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apkPath, apiKey: apiKey || undefined })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Strand analysis failed');
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Header */}
      <div className="glass-panel" style={{ padding: '20px', display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div style={{ background: 'rgba(0,240,255,0.1)', padding: '12px', borderRadius: '8px' }}>
          <BarChart2 size={30} style={{ color: 'var(--color-cyan)' }} />
        </div>
        <div>
          <h3 style={{ fontFamily: 'var(--font-cyber)', fontSize: '1rem' }}>
            LIVE PYTHON STRAND ANALYZERS — G1-G6 Swarm Swarm
          </h3>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Executes the actual G1-G6 Python agents (Semantic Oracle, Permission Graph, Phish Linguist, Net Shadow, Chrono Bomb, and Lineage Tracer) locally.
            Provide an Anthropic API key to unlock LLM-powered reasoning. Leave empty for rule-based analysis.
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h4 style={{ fontFamily: 'var(--font-cyber)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          ANALYSIS PARAMETERS
        </h4>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr auto', gap: '12px', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>APK Path / Identifier</label>
            <input
              className="cyber-input"
              value={apkPath}
              onChange={e => setApkPath(e.target.value)}
              placeholder="e.g. dummy_path.apk or C:\path\to\app.apk"
              style={{ width: '100%' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
              Anthropic API Key <span style={{ color: 'var(--text-muted)' }}>(optional — LLM reasoning)</span>
            </label>
            <input
              className="cyber-input"
              type="password"
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              placeholder="sk-ant-..."
              style={{ width: '100%' }}
            />
          </div>
          <button
            className="cyber-btn"
            onClick={handleRun}
            disabled={loading || !apkPath}
            style={{ padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}
          >
            {loading
              ? <><Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> RUNNING...</>
              : <><Dna size={14} /> RUN ALL 6 STRANDS</>
            }
          </button>
        </div>

        {error && (
          <div style={{
            display: 'flex', gap: '8px', alignItems: 'center',
            background: 'rgba(255,0,85,0.08)', padding: '10px 14px',
            borderRadius: '6px', border: '1px solid rgba(255,0,85,0.2)',
            fontSize: '0.8rem', color: 'var(--color-pink)'
          }}>
            <ShieldAlert size={15} style={{ flexShrink: 0 }} />
            {error}
          </div>
        )}
      </div>

      {/* Results */}
      {result && (
        <>
          {/* Fused score banner */}
          <div className="glass-panel pulse-glow-cyan" style={{
            padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-cyber)' }}>
                FUSED COMPOSITE PHANTOM SCORE CONTRIBUTION
              </div>
              <div style={{ fontFamily: 'var(--font-cyber)', fontSize: '1.4rem', marginTop: '4px' }}>
                <span style={{
                  color: (result.fused_g1_g6_score ?? result.fused_g1_g2_g3_g4_score ?? result.fused_g1_g2_score) >= 75 ? 'var(--color-pink)'
                    : (result.fused_g1_g6_score ?? result.fused_g1_g2_g3_g4_score ?? result.fused_g1_g2_score) >= 45 ? 'var(--color-amber)'
                    : 'var(--color-green)'
                }}>
                  {result.fused_g1_g6_score ?? result.fused_g1_g2_g3_g4_score ?? result.fused_g1_g2_score}
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}> / 100</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span className={
                (result.fused_g1_g6_score ?? result.fused_g1_g2_g3_g4_score ?? result.fused_g1_g2_score) >= 75 ? 'cyber-badge critical'
                  : (result.fused_g1_g6_score ?? result.fused_g1_g2_g3_g4_score ?? result.fused_g1_g2_score) >= 45 ? 'cyber-badge high'
                  : 'cyber-badge low'
              }>
                {(result.fused_g1_g6_score ?? result.fused_g1_g2_g3_g4_score ?? result.fused_g1_g2_score) >= 75 ? 'HIGH RISK'
                  : (result.fused_g1_g6_score ?? result.fused_g1_g2_g3_g4_score ?? result.fused_g1_g2_score) >= 45 ? 'MEDIUM RISK'
                  : 'LOW RISK'}
              </span>
              <CheckCircle2 size={18} style={{ color: 'var(--color-green)' }} />
            </div>
          </div>

          {/* Individual strand cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '20px' }}>
            <StrandCard strandKey="g1" data={result.g1} />
            <StrandCard strandKey="g2" data={result.g2} />
            {result.g3 && <StrandCard strandKey="g3" data={result.g3} />}
            {result.g4 && <StrandCard strandKey="g4" data={result.g4} />}
            {result.g5 && <StrandCard strandKey="g5" data={result.g5} />}
            {result.g6 && <StrandCard strandKey="g6" data={result.g6} />}
          </div>
        </>
      )}

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
