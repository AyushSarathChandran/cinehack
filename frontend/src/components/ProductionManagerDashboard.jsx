import React, { useState } from "react";
import ProductionDashboard from "./ProductionDashboard.jsx"; // Ensure this exists

// Theme & Colors
const FONT_FAMILY = "Inter, sans-serif";
const PRIMARY_BG = "#000000"; // Solid black
const STANDARD_BLUE = "#4A90E2";
const STANDARD_MAGENTA = "#A64D79";
const ACCENT_COLOR = "rgba(74, 144, 226, 0.2)";
const TEXT_COLOR = "#FFFFFF";
const SUBTLE_TEXT = "rgba(255,255,255,0.6)";
const ACTION_COLOR = "#007BFF";
const SUCCESS_COLOR = "#28A745";
const WARNING_COLOR = "#FFC107";
const DANGER_COLOR = "#DC3545";

const ProductionManagerDashboard = () => {
  const [postProgress, setPostProgress] = useState([
    { stage: "Picture Lock", progress: 60, status: "in-progress" },
    { stage: "Sound Mix", progress: 20, status: "pending" },
    { stage: "VFX Shots", progress: 10, status: "in-progress" },
    { stage: "Dubbing/ADR", progress: 0, status: "pending" },
    { stage: "Music Composition", progress: 0, status: "pending" },
  ]);

  const [schedule, setSchedule] = useState([
    { id: 'S1.T4', scene: "Hedgehog in a cage - Close up", director: "Jane Doe", location: "Studio 2, Set A", status: "complete", shotProgress: 100, prediction: 'on-schedule', requiredResource: 'ARRI Alexa Mini' },
    { id: 'S1.T5', scene: "The Director's breakdown", director: "Jane Doe", location: "Studio 1, Office Set", status: "in-progress", shotProgress: 75, prediction: 'low-risk', requiredResource: 'Sound Mixer: Zoom F8' },
    { id: 'S2.T1', scene: "Chase sequence start", director: "John Smith", location: "Backlot, Street 5", status: "in-progress", shotProgress: 30, prediction: 'high-risk', requiredResource: 'Lighting: Aputure 600D' },
    { id: 'S2.T2', scene: "Warehouse shootout", director: "John Smith", location: "New Location: Warehouse", status: "pending", shotProgress: 0, prediction: 'med-risk', requiredResource: 'ARRI Alexa Mini' },
  ]);

  const crew = ["Jane Doe (Director)", "John Smith (Director)", "Alex Chen (DP)", "Ben Willis (Sound)"];
  const locations = ["Studio 2, Set A", "Studio 1, Office Set", "Backlot, Street 5", "New Location: Warehouse"];

  const resourceData = [
    { item: "Camera: ARRI Alexa Mini", quantity: 3, available: 1, dailyCost: 1500 },
    { item: "Sound Mixer: Zoom F8", quantity: 2, available: 2, dailyCost: 300 },
    { item: "Lighting: Aputure 600D", quantity: 6, available: 4, dailyCost: 150 },
  ];

  const inputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: `1px solid ${ACCENT_COLOR}`,
    outline: "none",
    background: "rgba(0, 0, 0, 0.2)",
    color: TEXT_COLOR,
    fontFamily: FONT_FAMILY,
    fontSize: "0.9rem",
    width: "100%",
    boxSizing: "border-box",
  };

  const primaryButtonStyle = {
    padding: "12px 20px",
    borderRadius: "10px",
    background: STANDARD_BLUE,
    color: TEXT_COLOR,
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "1rem",
    fontFamily: FONT_FAMILY,
    transition: "0.3s ease-in-out",
    width: "100%",
    textAlign: "center",
  };

  const cardStyle = {
    padding: "2rem",
    borderRadius: "16px",
    background: "#111111",
    boxShadow: `0 4px 12px rgba(0,0,0,0.4)`,
    border: `1px solid ${ACCENT_COLOR}`,
  };

  const buttonStyle = {
    padding: "10px 15px",
    borderRadius: "8px",
    background: ACCENT_COLOR,
    color: TEXT_COLOR,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    margin: "10px 0"
  };

  const handleAssignmentChange = (id, field, value) => {
    setSchedule(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handlePostProgressUpdate = (stageName, newProgress, newStatus) => {
    setPostProgress(prev => prev.map(stage => stage.stage === stageName ? { ...stage, progress: newProgress, status: newStatus } : stage));
    alert(`Updated ${stageName} to ${newProgress}% (${newStatus})`);
  };

  const handleDynamicReschedule = () => {
    const highRisk = schedule.filter(s => s.prediction === 'high-risk' && s.status === 'in-progress');
    if (!highRisk.length) return alert("No high-risk scenes to reschedule.");
    const pending = schedule.filter(s => s.status === 'pending');
    if (pending.length) {
      setSchedule(prev => prev.map(item => {
        if (item.id === 'S2.T1') return { ...item, status: 'pending', shotProgress: 10, prediction: 're-scheduled' };
        if (item.id === 'S2.T2') return { ...item, status: 'in-progress', shotProgress: 5, prediction: 'priority' };
        return item;
      }));
      alert("Dynamic Reschedule Applied!");
    }
  };

  const [showProduction, setShowProduction] = useState(false);

  const getStatusColor = status => {
    switch (status) {
      case 'complete': return SUCCESS_COLOR;
      case 'in-progress': return ACTION_COLOR;
      case 'pending': return WARNING_COLOR;
      default: return SUBTLE_TEXT;
    }
  };

  const getPredictionColor = prediction => {
    switch (prediction) {
      case 'high-risk': return DANGER_COLOR;
      case 'med-risk': return WARNING_COLOR;
      case 'low-risk': return SUCCESS_COLOR;
      case 'on-schedule': return SUCCESS_COLOR;
      case 're-scheduled': return ACTION_COLOR;
      case 'priority': return STANDARD_MAGENTA;
      default: return SUBTLE_TEXT;
    }
  };

  const formatPrediction = prediction => {
    switch (prediction) {
      case 'high-risk': return 'HIGH RISK (Overrun)';
      case 'med-risk': return 'Medium Risk';
      case 'low-risk': return 'Low Risk';
      case 'on-schedule': return 'On Schedule';
      case 're-scheduled': return 'RESCHEDULED';
      case 'priority': return 'PRIORITY SCENE';
      default: return 'N/A';
    }
  };

  const PostProductionUpdateForm = ({ postProgress, onUpdate }) => {
    const [stage, setStage] = useState(postProgress[0]?.stage || '');
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('pending');
    const handleSubmit = e => {
      e.preventDefault();
      if (stage && progress >= 0 && progress <= 100) onUpdate(stage, parseInt(progress), status);
      else alert("Select stage & valid progress 0-100%");
    };
    const statusOptions = ['pending', 'in-progress', 'complete'];
    return (
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: '20px', alignItems: 'center', padding: '20px 0', borderTop: `1px solid ${ACCENT_COLOR}`, marginTop: '20px' }}>
        <select value={stage} onChange={e => setStage(e.target.value)} style={inputStyle}>
          <option value="" disabled>Select Stage</option>
          {postProgress.map(p => <option key={p.stage} value={p.stage}>{p.stage}</option>)}
        </select>
        <input type="number" value={progress} onChange={e => setProgress(e.target.value)} style={inputStyle} min="0" max="100" placeholder="Progress 0-100%" />
        <select value={status} onChange={e => setStatus(e.target.value)} style={inputStyle}>
          {statusOptions.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
        <button type="submit" style={{ ...primaryButtonStyle, background: STANDARD_MAGENTA, width: 'auto', padding: '10px 15px' }}>Update</button>
      </form>
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: PRIMARY_BG, fontFamily: FONT_FAMILY, color: TEXT_COLOR, padding: "40px" }}>
      <h1 style={{ fontWeight: 700, fontSize: "2.5rem", marginBottom: "10px", color: STANDARD_BLUE }}>
        Production Manager Console 🎬
      </h1>
      <p style={{ color: SUBTLE_TEXT, marginBottom: "40px" }}>Full control over daily operations, scheduling, and resource management.</p>

      {/* Production Dashboard */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.5fr", gap: "30px", marginBottom: "40px" }}>
        <div style={cardStyle}>
          <h2 style={{ marginBottom: "20px" }}>Daily Operations</h2>
          <button style={primaryButtonStyle} onClick={() => alert("Adding new scene...")}>+ Add New Scene</button>
          <button style={{ ...primaryButtonStyle, background: DANGER_COLOR, marginTop: "10px" }} onClick={handleDynamicReschedule}>Dynamic Reschedule 🔄</button>
          <p style={{ color: SUBTLE_TEXT, fontSize: "0.9rem", textAlign: "center", marginTop: "10px" }}>
            {schedule.filter(s => s.prediction === 'high-risk').length} scenes flagged as high-risk.
          </p>
        </div>

        <div style={cardStyle}>
          <h2 style={{ marginBottom: "15px" }}>Equipment & Resources</h2>
          {resourceData.map((res, index) => (
            <div key={index} style={{ display: "flex", justifyContent: "space-between", padding: "8px", borderBottom: `1px solid ${ACCENT_COLOR}` }}>
              <span>{res.item}</span>
              <span style={{ color: res.available > 0 ? SUCCESS_COLOR : DANGER_COLOR }}>{res.available} / {res.quantity}</span>
            </div>
          ))}
        </div>

        <div style={cardStyle}>
          <h2 style={{ marginBottom: "15px" }}>AI Overrun Prediction 🧠</h2>
          {schedule.filter(s => s.prediction !== 'on-schedule' && s.status !== 'complete').map(s => (
            <div key={s.id} style={{ padding: '10px', background: getPredictionColor(s.prediction) + '22', borderRadius: '8px', borderLeft: `4px solid ${getPredictionColor(s.prediction)}`, marginBottom: "10px" }}>
              <p style={{ margin: 0, fontWeight: 600, color: getPredictionColor(s.prediction) }}>
                {s.id}: {formatPrediction(s.prediction)}
              </p>
              <span style={{ fontSize: '0.8rem', color: SUBTLE_TEXT }}>{s.scene} | Requires: {s.requiredResource}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Production Dashboard Toggle */}
      <div style={{ ...cardStyle, marginBottom: "30px" }}>
        <h2>Production Schedule 📅</h2>
        <button style={buttonStyle} onClick={() => setShowProduction(prev => !prev)}>
          {showProduction ? "Hide" : "View"} Production Dashboard
        </button>
        {showProduction && <div style={{ marginTop: "30px" }}><ProductionDashboard /></div>}
      </div>

      {/* Post-Production Progress */}
      <div style={cardStyle}>
        <h2>Post-Production Progress</h2>

        {/* Progress Bars */}
        {postProgress.map(stage => (
          <div key={stage.stage} style={{ margin: "15px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
              <span>{stage.stage}</span>
              <span>{stage.progress}%</span>
            </div>
            <div style={{ height: "15px", width: "100%", background: "#222222", borderRadius: "10px", overflow: "hidden" }}>
              <div style={{
                width: `${stage.progress}%`,
                background: getStatusColor(stage.status),
                height: "100%",
                transition: "width 0.5s ease-in-out"
              }} />
            </div>
          </div>
        ))}

        <PostProductionUpdateForm postProgress={postProgress} onUpdate={handlePostProgressUpdate} />
      </div>
    </div>
  );
};

export default ProductionManagerDashboard;
