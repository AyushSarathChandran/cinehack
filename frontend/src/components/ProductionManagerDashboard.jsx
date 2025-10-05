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

// --- Add New Scene Modal Component ---
const AddNewSceneModal = ({ isOpen, onClose, onAddScene, crew, locations, resources }) => {
    if (!isOpen) return null;

    const [sceneData, setSceneData] = useState({
        id: '',
        scene: '',
        director: crew[0] || '',
        location: locations[0] || '',
        requiredResource: resources[0]?.item || ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSceneData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!sceneData.id || !sceneData.scene) {
            alert("Scene ID and Description are required.");
            return;
        }
        onAddScene({
            ...sceneData,
            status: "pending",
            shotProgress: 0,
            prediction: 'med-risk'
        });
    };
    
    const modalOverlayStyle = {
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
    };
    const modalContentStyle = {
        background: '#1a1a1a', padding: '2rem', borderRadius: '16px',
        width: 'clamp(300px, 90vw, 500px)', border: `1px solid ${ACCENT_COLOR}`,
        boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
    };
    const inputStyle = {
      padding: "12px", borderRadius: "8px", border: `1px solid ${ACCENT_COLOR}`,
      outline: "none", background: "rgba(0, 0, 0, 0.3)", color: TEXT_COLOR,
      fontFamily: FONT_FAMILY, fontSize: "1rem", width: "100%", boxSizing: "border-box",
    };

    return (
        <div style={modalOverlayStyle} onClick={onClose}>
            <div style={modalContentStyle} onClick={e => e.stopPropagation()}>
                <h2 style={{ color: STANDARD_BLUE, marginBottom: '2rem' }}>Add New Scene</h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input type="text" name="id" placeholder="Scene ID (e.g., S3.T1)" value={sceneData.id} onChange={handleChange} style={inputStyle} />
                    <textarea name="scene" placeholder="Scene Description (e.g., INT. COFFEE SHOP - DAY)" value={sceneData.scene} onChange={handleChange} style={{...inputStyle, minHeight: '80px'}} />
                    <select name="director" value={sceneData.director} onChange={handleChange} style={inputStyle}>
                        {crew.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <select name="location" value={sceneData.location} onChange={handleChange} style={inputStyle}>
                        {locations.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                    <select name="requiredResource" value={sceneData.requiredResource} onChange={handleChange} style={inputStyle}>
                        {resources.map(r => <option key={r.item} value={r.item}>{r.item}</option>)}
                    </select>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button type="button" onClick={onClose} style={{...inputStyle, background: '#333', cursor: 'pointer', color: SUBTLE_TEXT}}>Cancel</button>
                        <button type="submit" style={{...inputStyle, background: STANDARD_BLUE, cursor: 'pointer', color: TEXT_COLOR}}>Save Scene</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const ProductionManagerDashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [postProgress, setPostProgress] = useState([
    { stage: "Picture Lock", progress: 60, status: "in-progress" },
    { stage: "Sound Mix", progress: 20, status: "pending" },
    { stage: "VFX Shots", progress: 10, status: "in-progress" },
    { stage: "Dubbing/ADR", progress: 0, status: "pending" },
    { stage: "Music Composition", progress: 0, status: "pending" },
  ]);
  const [schedule, setSchedule] = useState([
    { id: 'S1.T4', scene: "Hedgehog in a cage - Close up", director: "Jane Doe (Director)", location: "Studio 2, Set A", status: "complete", shotProgress: 100, prediction: 'on-schedule', requiredResource: 'ARRI Alexa Mini' },
   { id: 'S2.T2', scene: "Warehouse shootout", director: "John Smith (Director)", location: "New Location: Warehouse", status: "pending", shotProgress: 0, prediction: 'low-risk', requiredResource: 'ARRI Alexa Mini' },
   { id: 'S2.T1', scene: "Chase sequence start", director: "John Smith (Director)", location: "Backlot, Street 5", status: "in-progress", shotProgress: 30, prediction: 'high-risk', requiredResource: 'Lighting: Aputure 600D' },
    { id: 'S2.T2', scene: "Warehouse shootout", director: "John Smith (Director)", location: "New Location: Warehouse", status: "pending", shotProgress: 0, prediction: 'high-risk', requiredResource: 'ARRI Alexa Mini' },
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

  const handleAddNewScene = (newScene) => {
    setSchedule(prev => [newScene, ...prev]);
    setIsModalOpen(false);
  };

  const handleAssignmentChange = (id, field, value) => {
    setSchedule(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handlePostProgressUpdate = (stageName, newProgress, newStatus) => {
    setPostProgress(prev => prev.map(stage => stage.stage === stageName ? { ...stage, progress: newProgress, status: newStatus } : stage));
    alert(`Updated ${stageName} to ${newProgress}% (${newStatus})`);
  };

  const handleDynamicReschedule = () => {
    const sceneToPostpone = schedule.find(s => s.prediction === 'high-risk' && s.status === 'in-progress');
    if (!sceneToPostpone) {
      return alert("No active high-risk scenes were found to reschedule.");
    }
    const sceneToAdvance = 
      schedule.find(s => s.status === 'pending' && (s.prediction === 'low-risk' || s.prediction === 'on-schedule') && s.location === sceneToPostpone.location) ||
      schedule.find(s => s.status === 'pending' && (s.prediction === 'low-risk' || s.prediction === 'on-schedule'));
    if (!sceneToAdvance) {
      return alert("No suitable low-risk scenes are available to swap with.");
    }
    setSchedule(prevSchedule => {
      return prevSchedule.map(item => {
        if (item.id === sceneToPostpone.id) {
          return { ...item, status: 'pending', prediction: 're-scheduled' };
        }
        if (item.id === sceneToAdvance.id) {
          return { ...item, status: 'in-progress', prediction: 'priority' };
        }
        return item;
      });
    });
    alert(`Reschedule Applied!\n- Postponed: "${sceneToPostpone.scene}"\n- Prioritized: "${sceneToAdvance.scene}"`);
  };

  const [showProduction, setShowProduction] = useState(false);

  const getStatusColor = status => { /* ... */ };
  const getPredictionColor = prediction => { /* ... */ };
  const formatPrediction = prediction => { /* ... */ };
  const PostProductionUpdateForm = ({ postProgress, onUpdate }) => { /* ... */ };

  return (
    <div style={{ minHeight: "100vh", background: PRIMARY_BG, fontFamily: FONT_FAMILY, color: TEXT_COLOR, padding: "40px" }}>
      <AddNewSceneModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAddScene={handleAddNewScene}
        crew={crew}
        locations={locations}
        resources={resourceData}
      />
      <h1 style={{ fontWeight: 700, fontSize: "2.5rem", marginBottom: "10px", color: STANDARD_BLUE }}>
        Production Manager Console 🎬
      </h1>
      <p style={{ color: SUBTLE_TEXT, marginBottom: "40px" }}>Full control over daily operations, scheduling, and resource management.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.5fr", gap: "30px", marginBottom: "40px" }}>
        <div style={cardStyle}>
          <h2 style={{ marginBottom: "20px" }}>Daily Operations</h2>
          <button style={primaryButtonStyle} onClick={() => setIsModalOpen(true)}>+ Add New Scene</button>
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
      <div style={{ ...cardStyle, marginBottom: "30px" }}>
        <h2>Production Schedule 📅</h2>
        <button style={buttonStyle} onClick={() => setShowProduction(prev => !prev)}>
          {showProduction ? "Hide" : "View"} Production Dashboard
        </button>
        {showProduction && <div style={{ marginTop: "30px" }}><ProductionDashboard /></div>}
      </div>
      <div style={cardStyle}>
        <h2>Post-Production Progress</h2>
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