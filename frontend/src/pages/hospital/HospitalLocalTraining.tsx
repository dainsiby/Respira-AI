import { useState } from "react";
import AppShell from "../../components/ui/AppShell";
import { useAuth } from "../../context/AuthContext";

interface TrainingLog {
    id: string;
    round: number;
    epochs: number;
    loss: number;
    accuracy: number;
    timestamp: string;
    status: "COMPLETED" | "RUNNING" | "FAILED";
}

export function HospitalLocalTraining() {
    const { hospital } = useAuth();

    // Training State
    const [isTraining, setIsTraining] = useState<boolean>(false);
    const [progress, setProgress] = useState<number>(0);
    const [currentEpoch, setCurrentEpoch] = useState<number>(0);
    const [currentLoss, setCurrentLoss] = useState<number>(0.42);
    const [currentAccuracy, setCurrentAccuracy] = useState<number>(88.4);

    // Hyperparameters
    const [epochs, setEpochs] = useState<number>(5);
    const [batchSize, setBatchSize] = useState<number>(32);
    const [learningRate, setLearningRate] = useState<string>("0.0001");
    const [optimizer, setOptimizer] = useState<string>("AdamW");

    // Logs
    const [logs, setLogs] = useState<TrainingLog[]>([
        { id: "TR-108", round: 4, epochs: 5, loss: 0.182, accuracy: 94.2, timestamp: "Today, 09:45 AM", status: "COMPLETED" },
        { id: "TR-107", round: 3, epochs: 5, loss: 0.224, accuracy: 92.6, timestamp: "Yesterday, 04:15 PM", status: "COMPLETED" },
        { id: "TR-106", round: 2, epochs: 10, loss: 0.289, accuracy: 89.8, timestamp: "Sep 04, 2026", status: "COMPLETED" },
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

            // Simulate decreasing loss & increasing accuracy
            setCurrentLoss((prev) => Math.max(0.12, parseFloat((prev - 0.05).toFixed(3))));
            setCurrentAccuracy((prev) => Math.min(96.5, parseFloat((prev + 1.4).toFixed(1))));

            if (ep >= epochs) {
                clearInterval(interval);
                setIsTraining(false);
                const newLog: TrainingLog = {
                    id: `TR-${Math.floor(109 + Math.random() * 90)}`,
                    round: logs.length + 2,
                    epochs,
                    loss: parseFloat((0.15 + Math.random() * 0.04).toFixed(3)),
                    accuracy: parseFloat((93.5 + Math.random() * 2.0).toFixed(1)),
                    timestamp: "Just now",
                    status: "COMPLETED"
                };
                setLogs((prev) => [newLog, ...prev]);
            }
        }, 1200);
    };

    return (
        <AppShell title={`Local AI Training & FL Node — ${hospital?.name || 'Hospital Node'}`}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                
                {/* Privacy Guarantee Alert */}
                <div style={{
                    backgroundColor: "#eff6ff",
                    borderLeft: "4px solid #2563eb",
                    borderRadius: "8px",
                    padding: "1rem 1.25rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <span style={{ fontSize: "1.25rem" }}>🔒</span>
                        <div>
                            <strong style={{ color: "#1e3a8a", fontSize: "0.9375rem" }}>Privacy-Preserving Federated Learning Guarantee</strong>
                            <div style={{ color: "#1e40af", fontSize: "0.8125rem", marginTop: "0.125rem" }}>
                                All clinical patient records, X-ray imaging files, and diagnostic notes remain strictly isolated within this local Hospital Node. Only model parameter weight gradients are calculated and synchronized with the central Cloud Coordinator.
                            </div>
                        </div>
                    </div>
                    <span style={{ backgroundColor: "#dbeafe", color: "#1e40af", fontWeight: 700, fontSize: "0.75rem", padding: "0.25rem 0.625rem", borderRadius: "9999px", whiteSpace: "nowrap" }}>
                        Node ID: {hospital?.hospital_id || 'HOSP-LOCAL-01'}
                    </span>
                </div>

                {/* Node Status Summary Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
                    
                    <div style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "1.25rem" }}>
                        <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Active Model</div>
                        <div style={{ fontSize: "1.125rem", fontWeight: 800, color: "#0f172a", marginTop: "0.25rem" }}>ResNet-50 v1.2.0</div>
                        <div style={{ fontSize: "0.75rem", color: "#166534", marginTop: "0.375rem", fontWeight: 600 }}>
                            ● Pneumonia CDS Engine
                        </div>
                    </div>

                    <div style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "1.25rem" }}>
                        <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>FL Node Status</div>
                        <div style={{ fontSize: "1.125rem", fontWeight: 800, color: "#166534", marginTop: "0.25rem" }}>Connected</div>
                        <div style={{ fontSize: "0.75rem", color: "#64748b", marginTop: "0.375rem" }}>
                            gRPC Cloud Sync Active
                        </div>
                    </div>

                    <div style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "1.25rem" }}>
                        <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Local Dataset Size</div>
                        <div style={{ fontSize: "1.125rem", fontWeight: 800, color: "#0f172a", marginTop: "0.25rem" }}>420 X-Ray Studies</div>
                        <div style={{ fontSize: "0.75rem", color: "#2563eb", marginTop: "0.375rem", fontWeight: 600 }}>
                            210 Normal / 210 Pneumonia
                        </div>
                    </div>

                    <div style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "1.25rem" }}>
                        <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>Last Parameter Sync</div>
                        <div style={{ fontSize: "1.125rem", fontWeight: 800, color: "#0f172a", marginTop: "0.25rem" }}>09:45 AM</div>
                        <div style={{ fontSize: "0.75rem", color: "#64748b", marginTop: "0.375rem" }}>
                            Round #4 Diff Uploaded
                        </div>
                    </div>

                </div>

                {/* Training Trigger & Progress Controls */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                    
                    {/* Training Configuration Panel */}
                    <div style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "1.5rem" }}>
                        <h3 style={{ margin: "0 0 1rem 0", fontSize: "1.125rem", color: "#0f172a", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            ⚡ Initiate Local Training Session
                        </h3>

                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <div>
                                <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#475569", marginBottom: "0.25rem" }}>
                                    Training Epochs
                                </label>
                                <input
                                    type="number"
                                    min={1}
                                    max={20}
                                    value={epochs}
                                    onChange={(e) => setEpochs(Number(e.target.value))}
                                    disabled={isTraining}
                                    style={{ width: "100%", padding: "0.5rem 0.75rem", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "0.875rem" }}
                                />
                            </div>

                            <div>
                                <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#475569", marginBottom: "0.25rem" }}>
                                    Batch Size
                                </label>
                                <select
                                    value={batchSize}
                                    onChange={(e) => setBatchSize(Number(e.target.value))}
                                    disabled={isTraining}
                                    style={{ width: "100%", padding: "0.5rem 0.75rem", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "0.875rem", backgroundColor: "#fff" }}
                                >
                                    <option value={16}>16 Studies / Batch</option>
                                    <option value={32}>32 Studies / Batch</option>
                                    <option value={64}>64 Studies / Batch</option>
                                </select>
                            </div>

                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                                <div>
                                    <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#475569", marginBottom: "0.25rem" }}>
                                        Learning Rate
                                    </label>
                                    <input
                                        type="text"
                                        value={learningRate}
                                        onChange={(e) => setLearningRate(e.target.value)}
                                        disabled={isTraining}
                                        style={{ width: "100%", padding: "0.5rem 0.75rem", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "0.875rem" }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#475569", marginBottom: "0.25rem" }}>
                                        Optimizer
                                    </label>
                                    <select
                                        value={optimizer}
                                        onChange={(e) => setOptimizer(e.target.value)}
                                        disabled={isTraining}
                                        style={{ width: "100%", padding: "0.5rem 0.75rem", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "0.875rem", backgroundColor: "#fff" }}
                                    >
                                        <option value="AdamW">AdamW</option>
                                        <option value="Adam">Adam</option>
                                        <option value="SGD">SGD</option>
                                    </select>
                                </div>
                            </div>

                            <button
                                onClick={handleStartTraining}
                                disabled={isTraining}
                                style={{
                                    marginTop: "0.5rem",
                                    backgroundColor: isTraining ? "#94a3b8" : "#2563eb",
                                    color: "#ffffff",
                                    border: "none",
                                    padding: "0.75rem 1.25rem",
                                    borderRadius: "8px",
                                    fontWeight: 700,
                                    fontSize: "0.9375rem",
                                    cursor: isTraining ? "not-allowed" : "pointer",
                                    transition: "background-color 0.15s",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "0.5rem"
                                }}
                            >
                                {isTraining ? "🏃 Running Local Epochs..." : "🚀 Start Local Training Session"}
                            </button>
                        </div>
                    </div>

                    {/* Live Training Status Monitor */}
                    <div style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "1.5rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                        <div>
                            <h3 style={{ margin: "0 0 1rem 0", fontSize: "1.125rem", color: "#0f172a" }}>
                                📊 Training Execution Monitor
                            </h3>

                            {isTraining ? (
                                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                    <div>
                                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.375rem" }}>
                                            <span>Progress (Epoch {currentEpoch} of {epochs})</span>
                                            <span style={{ color: "#2563eb" }}>{progress}%</span>
                                        </div>
                                        <div style={{ width: "100%", height: "10px", backgroundColor: "#e2e8f0", borderRadius: "9999px", overflow: "hidden" }}>
                                            <div style={{ width: `${progress}%`, height: "100%", backgroundColor: "#2563eb", transition: "width 0.3s" }} />
                                        </div>
                                    </div>

                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", backgroundColor: "#f8fafc", padding: "1rem", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                                        <div>
                                            <span style={{ fontSize: "0.75rem", color: "#64748b", fontWeight: 600 }}>CURRENT LOSS</span>
                                            <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "#dc2626" }}>{currentLoss}</div>
                                        </div>
                                        <div>
                                            <span style={{ fontSize: "0.75rem", color: "#64748b", fontWeight: 600 }}>ACCURACY</span>
                                            <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "#166534" }}>{currentAccuracy}%</div>
                                        </div>
                                    </div>

                                    <div style={{ fontSize: "0.8125rem", color: "#475569", backgroundColor: "#f1f5f9", padding: "0.75rem", borderRadius: "6px", fontFamily: "monospace" }}>
                                        [FL-CLIENT] Executing PyTorch ResNet-50 backward pass on tensor batch...
                                    </div>
                                </div>
                            ) : (
                                <div style={{ textAlign: "center", padding: "2rem 1rem", color: "#64748b" }}>
                                    <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🧠</div>
                                    <div style={{ fontWeight: 600, color: "#334155" }}>Local Engine Idle</div>
                                    <div style={{ fontSize: "0.8125rem", marginTop: "0.25rem" }}>
                                        Click <strong>Start Local Training Session</strong> to run model training on local hospital X-ray dataset tensors.
                                    </div>
                                </div>
                            )}
                        </div>

                        <div style={{ fontSize: "0.75rem", color: "#94a3b8", borderTop: "1px solid #f1f5f9", paddingTop: "0.75rem" }}>
                            Compute Hardware: CPU / CUDA Hardware Acceleration Active
                        </div>
                    </div>

                </div>

                {/* Training Logs Table */}
                <div style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "1.5rem" }}>
                    <h3 style={{ margin: "0 0 1rem 0", fontSize: "1.125rem", color: "#0f172a" }}>
                        📜 Local Training Run History
                    </h3>

                    <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.875rem" }}>
                        <thead>
                            <tr style={{ borderBottom: "2px solid #e2e8f0", color: "#64748b", fontSize: "0.75rem", textTransform: "uppercase" }}>
                                <th style={{ padding: "0.625rem 0.75rem" }}>Run ID</th>
                                <th style={{ padding: "0.625rem 0.75rem" }}>FL Round</th>
                                <th style={{ padding: "0.625rem 0.75rem" }}>Epochs</th>
                                <th style={{ padding: "0.625rem 0.75rem" }}>Final Loss</th>
                                <th style={{ padding: "0.625rem 0.75rem" }}>Accuracy</th>
                                <th style={{ padding: "0.625rem 0.75rem" }}>Timestamp</th>
                                <th style={{ padding: "0.625rem 0.75rem" }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map((log) => (
                                <tr key={log.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                                    <td style={{ padding: "0.75rem", fontWeight: 700, color: "#0f172a" }}>{log.id}</td>
                                    <td style={{ padding: "0.75rem" }}>Round #{log.round}</td>
                                    <td style={{ padding: "0.75rem" }}>{log.epochs} epochs</td>
                                    <td style={{ padding: "0.75rem", color: "#dc2626", fontWeight: 600 }}>{log.loss}</td>
                                    <td style={{ padding: "0.75rem", color: "#166534", fontWeight: 700 }}>{log.accuracy}%</td>
                                    <td style={{ padding: "0.75rem", color: "#64748b" }}>{log.timestamp}</td>
                                    <td style={{ padding: "0.75rem" }}>
                                        <span style={{
                                            backgroundColor: log.status === "COMPLETED" ? "#dcfce7" : "#fef3c7",
                                            color: log.status === "COMPLETED" ? "#166534" : "#92400e",
                                            padding: "0.2rem 0.5rem",
                                            borderRadius: "9999px",
                                            fontSize: "0.75rem",
                                            fontWeight: 700
                                        }}>
                                            {log.status}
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
}

export default HospitalLocalTraining;
