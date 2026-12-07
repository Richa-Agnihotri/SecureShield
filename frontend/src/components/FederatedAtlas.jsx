import React, { useState } from 'react';
import { Network, EyeOff, ShieldCheck, Database, Info, Activity } from 'lucide-react';

export default function FederatedAtlas({ result }) {
  const [epsilonVal, setEpsilonVal] = useState(0.15);
  const [noiseAdded, setNoiseAdded] = useState(true);

  if (!result || !result.federatedAtlas) {
    return (
      <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
        No Federated Atlas matches found. Run an APK analysis to inspect threat nodes.
      </div>
    );
  }

  const atlas = result.federatedAtlas;
  const nodes = atlas.nodes || [];
  const links = atlas.links || [];

  // Determine positions of nodes for custom SVG drawing (relative to 400x300 center 200, 150)
  const getNodePos = (id, index, total) => {
    if (id === 'Current APK') {
      return { x: 200, y: 140 };
    }
    // Distribute surrounding nodes in a circle
    const angle = (index - 1) * (360 / (total - 1)) * (Math.PI / 180);
    const radius = 100;
    return {
      x: 200 + radius * Math.cos(angle),
      y: 140 + radius * Math.sin(angle)
    };
  };

  const totalNodes = nodes.length;
  const nodePositions = nodes.reduce((acc, node, idx) => {
    acc[node.id] = getNodePos(node.id, idx, totalNodes);
    return acc;
  }, {});

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* 1. Header description */}
      <div className="glass-panel" style={{ padding: '20px', display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div style={{ background: 'rgba(174, 0, 255, 0.1)', padding: '12px', borderRadius: '8px' }}>
          <Network size={32} style={{ color: 'var(--color-purple)' }} />
        </div>
        <div>
          <h3 style={{ fontFamily: 'var(--font-cyber)', fontSize: '1rem', color: 'var(--text-primary)' }}>
            FEDERATED GENOME ATLAS (A-09) — Collective Network Defense
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: '1.4' }}>
            A shared, privacy-preserving threat intelligence layer where participating banks contribute anonymized genome fingerprints.
            Never shares raw APKs or customer data. Malware detected at one bank is immediately recognized across the consortium.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        
        {/* 2. Interactive SVG Network Map */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h4 style={{ fontFamily: 'var(--font-cyber)', fontSize: '0.85rem', color: 'var(--text-secondary)', alignSelf: 'flex-start', borderBottom: '1px solid var(--border-glow)', width: '100%', paddingBottom: '8px', marginBottom: '16px' }}>
            BEHAVIORAL DNA GENOME MATCH CLUSTERS
          </h4>

          <div style={{ position: 'relative', width: '100%', height: '300px', background: 'var(--bg-primary)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)', overflow: 'hidden' }}>
            <div className="scanner-overlay" style={{ opacity: 0.2 }}></div>
            
            <svg width="100%" height="100%" style={{ overflow: 'visible' }}>
              {/* Draw connections */}
              {links.map((link, idx) => {
                const sourcePos = nodePositions[link.source];
                const targetPos = nodePositions[link.target];
                if (!sourcePos || !targetPos) return null;
                
                return (
                  <g key={idx}>
                    {/* Connecting line */}
                    <line 
                      x1={sourcePos.x} 
                      y1={sourcePos.y} 
                      x2={targetPos.x} 
                      y2={targetPos.y} 
                      stroke="rgba(0, 240, 255, 0.25)" 
                      strokeWidth="2"
                      className="flowing-line"
                    />
                    {/* Similarity Score Label */}
                    <rect 
                      x={(sourcePos.x + targetPos.x) / 2 - 20} 
                      y={(sourcePos.y + targetPos.y) / 2 - 8} 
                      width="40" 
                      height="16" 
                      rx="3" 
                      fill="var(--bg-tertiary)" 
                      stroke="rgba(0, 240, 255, 0.3)" 
                      strokeWidth="1"
                    />
                    <text 
                      x={(sourcePos.x + targetPos.x) / 2} 
                      y={(sourcePos.y + targetPos.y) / 2 + 4} 
                      fill="var(--color-cyan)" 
                      fontSize="9" 
                      fontFamily="var(--font-mono)" 
                      textAnchor="middle"
                      fontWeight="bold"
                    >
                      {link.value}%
                    </text>
                  </g>
                );
              })}

              {/* Draw Nodes */}
              {nodes.map((node, idx) => {
                const pos = nodePositions[node.id];
                if (!pos) return null;
                const isCenter = node.id === 'Current APK';

                return (
                  <g key={idx}>
                    {/* Glowing outer shadow circle */}
                    <circle 
                      cx={pos.x} 
                      cy={pos.y} 
                      r={isCenter ? 24 : 18} 
                      fill="transparent" 
                      stroke={isCenter ? 'rgba(0,240,255,0.2)' : 'rgba(174,0,255,0.2)'} 
                      strokeWidth={isCenter ? 6 : 4} 
                    />
                    {/* Core circle */}
                    <circle 
                      cx={pos.x} 
                      cy={pos.y} 
                      r={isCenter ? 14 : 10} 
                      fill={isCenter ? 'var(--color-cyan)' : 'var(--color-purple)'} 
                      style={{ filter: isCenter ? 'drop-shadow(0 0 6px var(--color-cyan))' : 'drop-shadow(0 0 6px var(--color-purple))' }}
                    />
                    {/* Label text */}
                    <text 
                      x={pos.x} 
                      y={pos.y + (isCenter ? 36 : 28)} 
                      fill="var(--text-primary)" 
                      fontSize="10" 
                      fontFamily="var(--font-cyber)"
                      fontWeight={isCenter ? 'bold' : 'normal'}
                      textAnchor="middle"
                    >
                      {node.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* 3. Privacy, Anonymization & Security Settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Privacy controls */}
          <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h4 style={{ fontFamily: 'var(--font-cyber)', fontSize: '0.85rem', color: 'var(--text-secondary)', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }}>
              PRIVACY CONTROLS
            </h4>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <EyeOff size={18} style={{ color: 'var(--color-purple)' }} />
              <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Differential Privacy</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <span>Privacy Parameter (&epsilon;)</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-cyan)', fontWeight: 'bold' }}>{epsilonVal}</span>
              </div>
              <input 
                type="range" 
                min="0.05" 
                max="0.5" 
                step="0.05" 
                value={epsilonVal} 
                onChange={(e) => setEpsilonVal(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--color-cyan)' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', marginTop: '4px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', flexGrow: 1 }}>Inject Anonymization Noise</span>
              <input 
                type="checkbox" 
                checked={noiseAdded} 
                onChange={() => setNoiseAdded(!noiseAdded)}
                style={{ width: '16px', height: '16px', accentColor: 'var(--color-cyan)' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '6px', background: 'rgba(0,255,135,0.05)', padding: '10px', borderRadius: '6px', border: '1px solid rgba(0,255,135,0.1)' }}>
              <ShieldCheck size={16} style={{ color: 'var(--color-green)', flexShrink: 0 }} />
              <div style={{ fontSize: '0.7rem', color: 'var(--text-primary)' }}>
                <strong>DPDP Act 2023 Compliant:</strong> Customer PII and raw APK code stripped. Fingerprints fully anonymized.
              </div>
            </div>
          </div>

          {/* Atlas Metrics Card */}
          <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h4 style={{ fontFamily: 'var(--font-cyber)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              LIVE ATLAS STATS
            </h4>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Database size={14} style={{ color: 'var(--color-cyan)' }} /> Genomes Registered
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>12,482</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Activity size={14} style={{ color: 'var(--color-cyan)' }} /> Similarity Threshold
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>&gt; 0.82</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Info size={14} style={{ color: 'var(--color-cyan)' }} /> Matching Clusters
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>4 Families</span>
            </div>
          </div>

        </div>

      </div>

      {/* 4. Consortium Matching Details */}
      {atlas.banksReporting.length > 0 && (
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h4 style={{ fontFamily: 'var(--font-cyber)', fontSize: '0.85rem', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-glow)', paddingBottom: '10px', marginBottom: '16px' }}>
            CONSORTIUM THREAT HISTORY & CROSS-BANK MAPPING
          </h4>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Clustered Family Profile</div>
              <div style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--color-pink)', fontFamily: 'var(--font-cyber)', marginTop: '4px' }}>{atlas.similarFamily}</div>
            </div>

            <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Consortium Match Confidence</div>
              <div style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--color-cyan)', fontFamily: 'var(--font-cyber)', marginTop: '4px' }}>{atlas.matchRatio}</div>
            </div>

            <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Reporting Institutions</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                {atlas.banksReporting.map((bank, i) => (
                  <span key={i} className="cyber-badge high" style={{ fontSize: '0.65rem' }}>{bank}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
