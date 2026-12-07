import React from 'react';
import { Cpu, Scissors, Brain, Network, FileText, ChevronRight } from 'lucide-react';

export default function SwarmPipeline({ activeAgent, completedAgents, logs, currentApkName }) {
  const agents = [
    { id: 'A-01', name: 'Decompiler Sage', stage: 1, icon: Cpu, role: 'Decompilation & Normalization' },
    { id: 'A-02', name: 'Genome Splicer', stage: 2, icon: Scissors, role: 'Extracts 6 DNA Strands' },
    { id: 'A-03', name: 'Semantic Oracle', stage: 3, icon: Brain, role: 'Opcode intent analysis (G1)' },
    { id: 'A-04', name: 'Permission Graph AI', stage: 3, icon: Network, role: 'Causal permission chains (G2)' },
    { id: 'A-05', name: 'Phish Linguist', stage: 3, icon: Brain, role: 'Deception language UI (G3)' },
    { id: 'A-06', name: 'Net Shadow', stage: 3, icon: Network, role: 'Network C&C tracing (G4)' },
    { id: 'A-07', name: 'Chrono Bomb Detector', stage: 3, icon: Cpu, role: 'Temporal execution bombs (G5)' },
    { id: 'A-08', name: 'Lineage Tracer', stage: 3, icon: Scissors, role: 'Supply chain ancestry (G6)' },
    { id: 'A-09', name: 'Federated Judge', stage: 4, icon: Network, role: 'Cross-bank atlas check' },
    { id: 'A-10', name: 'Narrator AI', stage: 5, icon: FileText, role: 'Forensic threat dossier' },
    { id: 'A-11', name: 'Risk Composer', stage: 5, icon: ShieldAlertIcon, role: 'Phantom score composition' }
  ];

  function ShieldAlertIcon(props) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    );
  }

  const getAgentStatus = (agentId) => {
    if (activeAgent === agentId) return 'processing';
    if (completedAgents.includes(agentId)) return 'complete';
    return 'idle';
  };

  const getStageStatus = (stageNum) => {
    const stageAgents = agents.filter(a => a.stage === stageNum);
    const completedCount = stageAgents.filter(a => completedAgents.includes(a.id)).length;
    const isProcessing = stageAgents.some(a => activeAgent === a.id);
    
    if (completedCount === stageAgents.length) return 'complete';
    if (isProcessing || completedCount > 0) return 'processing';
    return 'idle';
  };

  const getStageColor = (status) => {
    if (status === 'complete') return 'var(--color-green)';
    if (status === 'processing') return 'var(--color-cyan)';
    return 'var(--text-muted)';
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', minHeight: '500px' }}>
      {/* Target status bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-glow)', paddingBottom: '12px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Swarm Analysis Target:</span>
          <h2 style={{ fontFamily: 'var(--font-cyber)', color: 'var(--color-cyan)', fontSize: '1.2rem', marginTop: '4px' }}>
            {currentApkName || "Waiting for APK..."}
          </h2>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <span style={{ width: '8px', height: '8px', background: 'var(--text-muted)', borderRadius: '50%' }}></span> Idle
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <span style={{ width: '8px', height: '8px', background: 'var(--color-cyan)', borderRadius: '50%', boxShadow: '0 0 8px var(--color-cyan)' }}></span> Active Reasoning
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <span style={{ width: '8px', height: '8px', background: 'var(--color-green)', borderRadius: '50%' }}></span> Strand Extracted
          </span>
        </div>
      </div>

      {/* SWARM PROCESS DIAGRAM */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px', position: 'relative', marginTop: '20px' }}>
        {/* Horizontal connector lines drawn via SVG */}
        <div style={{ position: 'absolute', top: '150px', left: 0, width: '100%', height: '2px', zIndex: 0, pointerEvents: 'none' }}>
          <svg width="100%" height="100" style={{ overflow: 'visible' }}>
            {/* Stage 1 to 2 */}
            <path 
              d="M 120 40 L 250 40" 
              stroke={getStageStatus(1) === 'complete' ? 'var(--color-green)' : 'var(--border-glow)'} 
              strokeWidth="2" 
              fill="none" 
              className={getStageStatus(1) === 'complete' && getStageStatus(2) === 'processing' ? 'flowing-line' : ''}
              style={{ stroke: getStageStatus(1) === 'complete' ? 'var(--color-green)' : 'rgba(0, 240, 255, 0.2)' }}
            />
            {/* Stage 2 to Stage 3 (splits into 6 paths) */}
            {[0, 1, 2, 3, 4, 5].map((idx) => {
              const yVal = -100 + idx * 45;
              return (
                <path 
                  key={idx}
                  d={`M 360 40 Q 420 40, 420 ${yVal} L 470 ${yVal}`}
                  stroke={getStageStatus(2) === 'complete' ? 'var(--color-cyan)' : 'var(--border-glow)'}
                  strokeWidth="1.5"
                  fill="none"
                  style={{ stroke: getAgentStatus(`A-0${idx + 3}`) === 'complete' ? 'var(--color-green)' : getAgentStatus(`A-0${idx + 3}`) === 'processing' ? 'var(--color-cyan)' : 'rgba(255,255,255,0.05)' }}
                />
              );
            })}
            {/* Stage 3 to 4 (converges) */}
            {[0, 1, 2, 3, 4, 5].map((idx) => {
              const yVal = -100 + idx * 45;
              return (
                <path 
                  key={idx}
                  d={`M 660 ${yVal} Q 700 ${yVal}, 700 40 L 760 40`}
                  stroke={getAgentStatus(`A-0${idx + 3}`) === 'complete' ? 'var(--color-green)' : 'var(--border-glow)'}
                  strokeWidth="1.5"
                  fill="none"
                  style={{ stroke: getAgentStatus(`A-0${idx + 3}`) === 'complete' ? 'var(--color-green)' : 'rgba(255,255,255,0.05)' }}
                />
              );
            })}
            {/* Stage 4 to 5 */}
            <path 
              d={`M 870 40 L 980 15`} 
              stroke={getStageStatus(4) === 'complete' ? 'var(--color-green)' : 'var(--border-glow)'} 
              strokeWidth="2" 
              fill="none"
              style={{ stroke: getStageStatus(4) === 'complete' ? 'var(--color-green)' : 'rgba(255,255,255,0.05)' }}
            />
            <path 
              d={`M 870 40 L 980 65`} 
              stroke={getStageStatus(4) === 'complete' ? 'var(--color-green)' : 'var(--border-glow)'} 
              strokeWidth="2" 
              fill="none"
              style={{ stroke: getStageStatus(4) === 'complete' ? 'var(--color-green)' : 'rgba(255,255,255,0.05)' }}
            />
          </svg>
        </div>

        {/* STAGE 1: APK Ingestion */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', zIndex: 1 }}>
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 'bold', fontFamily: 'var(--font-cyber)' }}>STAGE 1</span>
            <h4 style={{ fontSize: '0.8rem', color: getStageColor(getStageStatus(1)), fontFamily: 'var(--font-cyber)' }}>APK INGESTION</h4>
          </div>
          <div style={{ marginTop: '100px' }}>
            {renderAgentCard(agents[0])}
          </div>
        </div>

        {/* STAGE 2: Genome Extraction */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', zIndex: 1 }}>
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 'bold', fontFamily: 'var(--font-cyber)' }}>STAGE 2</span>
            <h4 style={{ fontSize: '0.8rem', color: getStageColor(getStageStatus(2)), fontFamily: 'var(--font-cyber)' }}>GENOME EXTRACTION</h4>
          </div>
          <div style={{ marginTop: '100px' }}>
            {renderAgentCard(agents[1])}
          </div>
        </div>

        {/* STAGE 3: Semantic Analysis */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 'bold', fontFamily: 'var(--font-cyber)' }}>STAGE 3</span>
            <h4 style={{ fontSize: '0.8rem', color: getStageColor(getStageStatus(3)), fontFamily: 'var(--font-cyber)' }}>SEMANTIC ANALYSIS</h4>
          </div>
          {agents.slice(2, 8).map(agent => renderAgentCard(agent))}
        </div>

        {/* STAGE 4: Federated Scoring */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', zIndex: 1 }}>
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 'bold', fontFamily: 'var(--font-cyber)' }}>STAGE 4</span>
            <h4 style={{ fontSize: '0.8rem', color: getStageColor(getStageStatus(4)), fontFamily: 'var(--font-cyber)' }}>FEDERATED SCORING</h4>
          </div>
          <div style={{ marginTop: '100px' }}>
            {renderAgentCard(agents[8])}
          </div>
        </div>

        {/* STAGE 5: Risk Report & Action */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px', zIndex: 1 }}>
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 'bold', fontFamily: 'var(--font-cyber)' }}>STAGE 5</span>
            <h4 style={{ fontSize: '0.8rem', color: getStageColor(getStageStatus(5)), fontFamily: 'var(--font-cyber)' }}>ACTION & DOSSIER</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '60px' }}>
            {renderAgentCard(agents[9])}
            {renderAgentCard(agents[10])}
          </div>
        </div>
      </div>

      {/* REASONING LOG PANEL */}
      <div className="glass-panel" style={{ marginTop: '24px', padding: '16px', background: 'rgba(8, 9, 13, 0.8)', border: '1px solid var(--border-glow)' }}>
        <h4 style={{ fontFamily: 'var(--font-cyber)', fontSize: '0.85rem', color: 'var(--color-cyan)', borderBottom: '1px solid rgba(0, 240, 255, 0.1)', paddingBottom: '8px', marginBottom: '12px' }}>
          SWARM AGENT REAL-TIME REASONING FEED
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '160px', overflowY: 'auto', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
          {logs.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', textAlign: 'center', padding: '10px' }}>
              Swarm idle. Ingest an APK or select a sample to watch the analysis stream...
            </div>
          ) : (
            logs.map((log, i) => (
              <div key={i} style={{ borderLeft: `2px solid ${log.status === 'complete' ? 'var(--color-green)' : 'var(--color-cyan)'}`, paddingLeft: '8px', animation: 'fadeIn 0.2s ease-out' }}>
                <span style={{ color: 'var(--text-muted)', marginRight: '6px' }}>[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                <span style={{ color: log.status === 'complete' ? 'var(--color-green)' : 'var(--color-cyan)', fontWeight: 'bold', marginRight: '6px' }}>
                  {log.agent} ({log.title}):
                </span>
                <span style={{ color: 'var(--text-primary)' }}>{log.message || "Initializing reasoning parameters..."}</span>
              </div>
            ))
          )}
        </div>
      </div>
      
      {/* Styles for nodes and glow */}
      <style>{`
        @keyframes pulseBorder {
          0%, 100% { border-color: rgba(0, 240, 255, 0.3); box-shadow: 0 0 5px rgba(0, 240, 255, 0.2); }
          50% { border-color: var(--color-cyan); box-shadow: 0 0 15px rgba(0, 240, 255, 0.5); }
        }
        .agent-node-processing {
          animation: pulseBorder 1.5s infinite;
          background: rgba(0, 240, 255, 0.05) !important;
        }
        .agent-node-complete {
          border-color: var(--color-green) !important;
          box-shadow: 0 0 10px rgba(0, 255, 135, 0.2);
          background: rgba(0, 255, 135, 0.03) !important;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-4px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );

  function renderAgentCard(agent) {
    const status = getAgentStatus(agent.id);
    const AgentIcon = agent.icon;
    
    let borderStyle = '1px solid rgba(255, 255, 255, 0.05)';
    let nodeClass = '';
    let iconColor = 'var(--text-secondary)';

    if (status === 'processing') {
      nodeClass = 'agent-node-processing';
      iconColor = 'var(--color-cyan)';
    } else if (status === 'complete') {
      nodeClass = 'agent-node-complete';
      iconColor = 'var(--color-green)';
    }

    return (
      <div 
        key={agent.id}
        className={nodeClass}
        style={{
          width: '180px',
          padding: '10px 12px',
          borderRadius: '8px',
          background: 'var(--bg-secondary)',
          border: borderStyle,
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          transition: 'all 0.3s ease',
          fontSize: '0.8rem',
          textAlign: 'left'
        }}
      >
        <div style={{ 
          background: status === 'processing' ? 'rgba(0,240,255,0.1)' : status === 'complete' ? 'rgba(0,255,135,0.1)' : 'rgba(255,255,255,0.03)',
          padding: '6px',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <AgentIcon size={16} style={{ color: iconColor }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <span style={{ fontFamily: 'var(--font-cyber)', fontSize: '0.65rem', color: iconColor, fontWeight: 'bold' }}>{agent.id}</span>
            {status === 'processing' && <span style={{ width: '6px', height: '6px', background: 'var(--color-cyan)', borderRadius: '50%', animation: 'pulse 1s infinite' }}></span>}
          </div>
          <span style={{ fontWeight: 'bold', color: 'var(--text-primary)', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden', fontSize: '0.75rem' }}>{agent.name}</span>
          <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>{agent.role}</span>
        </div>
      </div>
    );
  }
}
