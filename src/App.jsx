import React, { useState } from "react";
import Board from "./Board";

const App = () => {
  const [screen, setScreen] = useState("setup");
  const [dimensions, setDimensions] = useState({ x: 3, y: 3 });

  return (
    <>
      {screen === "setup" ? (
        <div style={styles.container}>
          <div style={styles.setupWrapper}>
            <h1 style={styles.title}>Tic Tac Toe Game</h1>

            <div style={styles.setupCard}>
              <div style={styles.inputRow}>
                <div style={styles.inputGroup}>
                  <label style={styles.inputLabel}>Rows</label>
                  <input
                    type="number"
                    min="3"
                    max="10"
                    value={dimensions.y}
                    onChange={(e) =>
                      setDimensions({
                        ...dimensions,
                        y: parseInt(e.target.value) || 3,
                      })
                    }
                    style={styles.inputField}
                  />
                </div>
                <div style={styles.inputGroup}>
                  <label style={styles.inputLabel}>Columns</label>
                  <input
                    type="number"
                    min="3"
                    max="10"
                    value={dimensions.x}
                    onChange={(e) =>
                      setDimensions({
                        ...dimensions,
                        x: parseInt(e.target.value) || 3,
                      })
                    }
                    style={styles.inputField}
                  />
                </div>
              </div>

              <button
                onClick={() => setScreen("game")}
                style={styles.btnPlay}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#7E22CE";
                  e.currentTarget.style.boxShadow =
                    "0 10px 15px -3px rgba(147, 51, 234, 0.3)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#9333EA";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Play
              </button>
            </div>
          </div>
        </div>
      ) : (
        <Board boardSize={dimensions} setScreen={setScreen} />
      )}
      <div
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          textAlign: "center",
          fontSize: "12px",
        }}
      >
        Designed & Developed by:
        <br />
        <strong style={{ color: "#9333EA" }}>Aqeel Mohammed</strong>
      </div>
    </>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#F9FAFB",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "32px",
  },
  setupWrapper: {
    width: "100%",
    maxWidth: "28rem",
  },
  title: {
    fontSize: "2.25rem",
    fontWeight: "bold",
    color: "#1F2937",
    textAlign: "center",
    marginBottom: "48px",
  },
  setupCard: {
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    padding: "32px",
  },
  inputRow: {
    display: "flex",
    gap: "16px",
    marginBottom: "24px",
  },
  inputGroup: {
    flex: 1,
  },
  inputLabel: {
    display: "block",
    fontSize: "0.875rem",
    fontWeight: "500",
    color: "#374151",
    marginBottom: "8px",
  },
  inputField: {
    width: "100%",
    padding: "12px 16px",
    border: "2px solid #D1D5DB",
    borderRadius: "8px",
    fontSize: "1rem",
    transition: "border-color 0.2s",
  },
  btnPlay: {
    width: "100%",
    backgroundColor: "#9333EA",
    color: "white",
    padding: "12px",
    borderRadius: "8px",
    fontWeight: "600",
    fontSize: "1rem",
    border: "none",
    cursor: "pointer",
    transition: "all 0.2s",
  },
};

export default App;
