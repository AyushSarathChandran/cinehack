import React, { useState } from "react";
import ProductionDashboard from "./ProductionDashboard.jsx";

const FONT_FAMILY = "Inter, sans-serif";
const PRIMARY_BG = "#101014";
const ACCENT_COLOR = "rgba(255, 255, 255, 0.15)";
const TEXT_COLOR = "rgba(255, 255, 255, 0.9)";
const SUBTLE_TEXT = "rgba(255, 255, 255, 0.6)";

const DirectorDashboard = () => {
  const [showProduction, setShowProduction] = useState(false);

  // --- Scene data with checkbox status ---
  const [scenes, setScenes] = useState([
    { id: 1, day: "Day 1", completed: false },
    { id: 2, day: "Day 2", completed: false },
    { id: 3, day: "Day 3", completed: false },
    { id: 4, day: "Day 4", completed: false },
  ]);

  // --- Post-production progress data ---
  const postProgress = [
    { stage: "Editing", progress: 70, status: "in-progress" },
    { stage: "Sound Mixing", progress: 40, status: "in-progress" },
    { stage: "Color Grading", progress: 20, status: "pending" },
    { stage: "VFX & Final Review", progress: 0, status: "pending" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "complete":
        return "#00cc66";
      case "in-progress":
        return "#ffcc00";
      default:
        return "#ff5050";
    }
  };

  // --- Handle checkbox toggle ---
  const toggleScene = (id) => {
    setScenes((prev) =>
      prev.map((scene) =>
        scene.id === id ? { ...scene, completed: !scene.completed } : scene
      )
    );
  };

  // --- Calculate overall progress dynamically based on scenes ---
  const totalProgress =
    ((scenes.filter((s) => s.completed).length / scenes.length) * 100).toFixed(
      0
    );

  const cardStyle = {
    padding: "2rem",
    borderRadius: "16px",
    background: "rgba(255, 255, 255, 0.02)",
    boxShadow: "0 4px 30px rgba(0, 0, 0, 0.2)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
  };

  const buttonStyle = {
    padding: "12px 20px",
    borderRadius: "10px",
    background: ACCENT_COLOR,
    color: TEXT_COLOR,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "1rem",
    fontFamily: FONT_FAMILY,
    transition: "0.2s ease-in-out",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: PRIMARY_BG,
        fontFamily: FONT_FAMILY,
        color: TEXT_COLOR,
        padding: "40px",
      }}
    >
      <h1 style={{ fontWeight: 700, fontSize: "2.5rem" }}>Director Dashboard 🎬</h1>
      <p style={{ color: SUBTLE_TEXT, marginBottom: "30px" }}>
        Manage your film workflow from production to post-production.
      </p>

      {/* ✅ Overall Progress Bar */}
      <div style={{ ...cardStyle, marginBottom: "30px" }}>
        <h2>Overall Progress</h2>
        <p style={{ color: SUBTLE_TEXT }}>{totalProgress}% Complete</p>
        <div
          style={{
            height: "10px",
            width: "100%",
            background: "rgba(255,255,255,0.1)",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${totalProgress}%`,
              height: "100%",
              background: "#00cc66",
              transition: "width 0.4s ease-in-out",
            }}
          />
        </div>
      </div>

      {/* 🎥 Production Section */}
      <div style={{ ...cardStyle, marginBottom: "30px" }}>
        <h2>Production & Preproduction Part</h2>
        <button
          style={buttonStyle}
          onClick={() => setShowProduction((prev) => !prev)}
        >
          {showProduction ? "Hide" : "View"} Production Schedule 📅
        </button>

        {showProduction && (
          <div style={{ marginTop: "30px" }}>
            <ProductionDashboard />

            {/* 🎬 Scene Checklist */}
            <div style={{ ...cardStyle, marginTop: "20px" }}>
              <h2>Scene Progress 📋</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {scenes.map((scene) => (
                  <label
                    key={scene.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={scene.completed}
                      onChange={() => toggleScene(scene.id)}
                    />
                    <span style={{ fontWeight: 600 }}>{scene.day}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 🎞️ Post-Production Notes */}
      <div style={{ ...cardStyle, marginBottom: "30px" }}>
        <h2>Add Notes</h2>
        <textarea
          placeholder="Add notes for post-production team..."
          style={{
            width: "100%",
            minHeight: "100px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "8px",
            color: TEXT_COLOR,
            fontFamily: FONT_FAMILY,
            padding: "10px",
          }}
        />
        <button
          style={{ ...buttonStyle, marginTop: "10px" }}
          onClick={() => alert("Notes submitted to post-production team.")}
        >
          Submit Notes 📤
        </button>
      </div>

      {/* 🎬 Post-Production Tracking */}
      <div style={{ ...cardStyle, marginBottom: "30px" }}>
        <h2 style={{ marginBottom: "20px" }}>Post-Production Tracking 🎞️</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {postProgress.map((stage) => (
            <div
              key={stage.stage}
              style={{
                padding: "15px",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.05)",
                borderLeft: `5px solid ${getStatusColor(stage.status)}`,
              }}
            >
              <p
                style={{
                  margin: "0 0 10px 0",
                  color: TEXT_COLOR,
                  fontWeight: 600,
                }}
              >
                {stage.stage}
                <span
                  style={{
                    float: "right",
                    fontWeight: 700,
                    color: getStatusColor(stage.status),
                  }}
                >
                  {stage.progress}%
                </span>
              </p>
              <div
                style={{
                  height: "6px",
                  background: ACCENT_COLOR,
                  borderRadius: "3px",
                }}
              >
                <div
                  style={{
                    width: `${stage.progress}%`,
                    height: "100%",
                    background: getStatusColor(stage.status),
                    borderRadius: "3px",
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: "0.85rem",
                  color: SUBTLE_TEXT,
                  marginTop: "8px",
                  display: "block",
                }}
              >
                Status: {stage.status.replace("-", " ").toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DirectorDashboard;
