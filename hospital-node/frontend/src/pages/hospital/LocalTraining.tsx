import React, { useState } from 'react';
import { AppShell } from '../../components/ui/AppShell';
import { Cpu, Play, CheckCircle2, Shield, Database, RefreshCw } from 'lucide-react';

interface TrainingRun {
  id: string;
  round: number;
  epochs: number;
  loss: number;
  accuracy: number;
  timestamp: string;
  status: 'COMPLETED' | 'RUNNING' | 'FAILED';
}

export const LocalTraining: React.FC = () => {
  const [isTraining, setIsTraining] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [currentEpoch, setCurrentEpoch] = useState<number>(0);
  const [currentLoss, setCurrentLoss] = useState<number>(0.42);
  const [currentAccuracy, setCurrentAccuracy] = useState<number>(88.4);

  const [epochs, setEpochs] = useState<number>(5);
  const [batchSize, setBatchSize] = useState<number>(32);
  const [learningRate, setLearningRate] = useState<string>('0.0001');

  const [history, setHistory] = useState<TrainingRun[]>([
    { id: 'TR-108', round: 4, epochs: 5, loss: 0.182, accuracy: 94.2, timestamp: 'Today, 09:45 AM', status: 'COMPLETED' },
    { id: 'TR-107', round: 3, epochs: 5, loss: 0.224, accuracy: 92.6, timestamp: 'Yesterday, 04:15 PM', status: 'COMPLETED' },
    { id: 'TR-106', round: 2, epochs: 10, loss: 0.289, accuracy: 89.8, timestamp: 'Sep 04, 2026', status: 'COMPLETED' },
  ]);

  const handleStartTraining = () => {
    setIsTraining(true);
    setProgress(0);
    setCurrentEpoch(0);
    setCurrentLoss(0.45);
    setCurrentAccuracy(87.5);

    let ep = 0;
    const interval = setInterval(() => {
      ep += 1;
      setCurrentEpoch(ep);
      const prg = Math.min(100, Math.round((ep / epochs) * 100));
      setProgress(prg);

      setCurrentLoss((prev) => Math.max(0.12, parseFloat((prev - 0.05).toFixed(3))));
      setCurrentAccuracy((prev) => Math.min(96.5, parseFloat((prev + 1.4).toFixed(1))));

      if (ep >= epochs) {
        clearInterval(interval);
        setIsTraining(false);
        const newRun: TrainingRun = {
          id: `TR-${Math.floor(109 + Math.random() * 90)}`,
          round: history.length + 2,
          epochs,
          loss: parseFloat((0.15 + Math.random() * 0.04).toFixed(3)),
          accuracy: parseFloat((93.5 + Math.random() * 2.0).toFixed(1)),
          timestamp: 'Just now',
          status: 'COMPLETED',
        };
        setHistory((prev) => [newRun, ...prev]);
      }
    }, 1200);
  };

  return (
    <AppShell>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Banner */}
        <div style={{
          backgroundColor: '#eff6ff',
          borderLeft: '4px solid #2563eb',
          padding: '1.25rem',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Shield style={{ color: '#2563eb' }} size={24} />
            <div>
              <h3 style={{ margin: 0, fontSize: '1rem', color: '#1e3a8a', fontWeight: 700 }}>
                Privacy-Preserving Federated Learning Node
              </h3>
              <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: '#1e40af' }}>
                All DICOM images and patient records remain strictly isolated within this local node. Only parameter weight updates leave the node.
              </p>
            </div>
          </div>
          <span style={{ backgroundColor: '#dbeafe', color: '#1e40af', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontWeight: 700, fontSize: '0.75rem' }}>
            Node: HOSP-DEMO-01
          </span>
        </div>

        {/* Metrics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div style={{ backgroundColor: '#ffffff', padding: '1.25rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Active Model</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginTop: '0.25rem' }}>ResNet-50 v1.2.0</div>
            <div style={{ fontSize: '0.75rem', color: '#166534', fontWeight: 600, marginTop: '0.25rem' }}>● Local Inference Active</div>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.25rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>FL Client Connectivity</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#166534', marginTop: '0.25rem' }}>Connected</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>Syncing to Cloud Coordinator</div>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.25rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Local Dataset</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginTop: '0.25rem' }}>420 X-Ray Studies</div>
            <div style={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: 600, marginTop: '0.25rem' }}>210 Pneumonia / 210 Normal</div>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.25rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Last Parameter Sync</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginTop: '0.25rem' }}>09:45 AM</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>Round #4 Weight Diff</div>
          </div>
        </div>

        {/* Training Action Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.125rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Cpu size={20} /> Configure Local Training Session
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.25rem' }}>Epochs</label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={epochs}
                  onChange={(e) => setEpochs(Number(e.target.value))}
                  disabled={isTraining}
                  style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.25rem' }}>Batch Size</label>
                <select
                  value={batchSize}
                  onChange={(e) => setBatchSize(Number(e.target.value))}
                  disabled={isTraining}
                  style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#fff' }}
                >
                  <option value={16}>16 Studies / Batch</option>
                  <option value={32}>32 Studies / Batch</option>
                  <option value={64}>64 Studies / Batch</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.25rem' }}>Learning Rate</label>
                <input
                  type="text"
                  value={learningRate}
                  onChange={(e) => setLearningRate(e.target.value)}
                  disabled={isTraining}
                  style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <button
                onClick={handleStartTraining}
                disabled={isTraining}
                style={{
                  backgroundColor: isTraining ? '#94a3b8' : '#2563eb',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.75rem 1.25rem',
                  borderRadius: '6px',
                  fontWeight: 700,
                  fontSize: '0.9375rem',
                  cursor: isTraining ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  marginTop: '0.5rem'
                }}
              >
                {isTraining ? <RefreshCw className="spin" size={18} /> : <Play size={18} />}
                {isTraining ? 'Executing Epochs...' : 'Start Local AI Training'}
              </button>
            </div>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.125rem', color: '#0f172a' }}>Execution Progress Monitor</h3>

              {isTraining ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                      <span>Epoch {currentEpoch} / {epochs}</span>
                      <span style={{ color: '#2563eb' }}>{progress}%</span>
                    </div>
                    <div style={{ width: '100%', height: '10px', backgroundColor: '#e2e8f0', borderRadius: '9999px', overflow: 'hidden' }}>
                      <div style={{ width: `${progress}%`, height: '100%', backgroundColor: '#2563eb', transition: 'width 0.3s' }} />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>LOSS</span>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#dc2626' }}>{currentLoss}</div>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>ACCURACY</span>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#166534' }}>{currentAccuracy}%</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem 1rem', color: '#64748b' }}>
                  <Database size={40} style={{ marginBottom: '0.5rem', color: '#94a3b8' }} />
                  <div style={{ fontWeight: 600, color: '#334155' }}>Node Training Idle</div>
                  <div style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
                    Press <strong>Start Local AI Training</strong> to calculate gradient updates on local dataset tensors.
                  </div>
                </div>
              )}
            </div>

            <div style={{ fontSize: '0.75rem', color: '#94a3b8', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
              Execution Framework: PyTorch + Flower FL Client Engine
            </div>
          </div>
        </div>

        {/* History Table */}
        <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.125rem', color: '#0f172a' }}>Local Training Run History</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '0.625rem' }}>Run ID</th>
                <th style={{ padding: '0.625rem' }}>FL Round</th>
                <th style={{ padding: '0.625rem' }}>Epochs</th>
                <th style={{ padding: '0.625rem' }}>Final Loss</th>
                <th style={{ padding: '0.625rem' }}>Accuracy</th>
                <th style={{ padding: '0.625rem' }}>Timestamp</th>
                <th style={{ padding: '0.625rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.75rem', fontWeight: 700 }}>{h.id}</td>
                  <td style={{ padding: '0.75rem' }}>Round #{h.round}</td>
                  <td style={{ padding: '0.75rem' }}>{h.epochs}</td>
                  <td style={{ padding: '0.75rem', color: '#dc2626', fontWeight: 600 }}>{h.loss}</td>
                  <td style={{ padding: '0.75rem', color: '#166534', fontWeight: 700 }}>{h.accuracy}%</td>
                  <td style={{ padding: '0.75rem', color: '#64748b' }}>{h.timestamp}</td>
                  <td style={{ padding: '0.75rem' }}>
                    <span style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '0.25rem 0.5rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700 }}>
                      <CheckCircle2 size={12} style={{ display: 'inline', marginRight: '4px' }} />
                      {h.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </AppShell>
  );
};

export default LocalTraining;
