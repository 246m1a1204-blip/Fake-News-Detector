import React, { useState } from "react";
import axios from "axios";
import {
  AlertTriangle,
  CheckCircle,
  ShieldAlert,
  FileText,
  RefreshCw,
  BarChart2,
} from "lucide-react";

function App() {
  const [newsText, setNewsText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!newsText.trim() || newsText.trim().length < 10) {
      setError(
        "Please enter a valid news article text (minimum 10 characters).",
      );
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      // Connects directly to local FastAPI server instance
      const response = await axios.post("http://127.0.0.1:8000/predict", {
        text: newsText,
      });
      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Failed to connect with AI Prediction Engine. Make sure backend server is running.",
      );
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setNewsText("");
    setResult(null);
    setError("");
  };

  return (
    <div style={styles.container}>
      {/* Header Panel Layout */}
      <header style={styles.header}>
        <ShieldAlert size={38} color="#6366f1" />
        <h1 style={styles.title}>AI Fake News Detection Dashboard</h1>
        <p style={styles.subtitle}>
          BERT-powered natural language classification pipeline interface
        </p>
      </header>

      <main style={styles.mainContent}>
        {/* Input Text Form Matrix Control Panel Section */}
        <section style={styles.card}>
          <h2 style={styles.sectionHeading}>
            <FileText size={18} style={{ marginRight: "8px" }} />
            Analyze News Article
          </h2>
          <form onSubmit={handleAnalyze}>
            <textarea
              style={styles.textarea}
              placeholder="Paste the full text of the news article or statement here to evaluate mathematical parameters tracking patterns checks structures verification..."
              value={newsText}
              onChange={(e) => setNewsText(e.target.value)}
              disabled={loading}
            />

            {error && <div style={styles.errorBanner}>{error}</div>}

            <div style={styles.buttonGroup}>
              <button
                type="button"
                onClick={clearForm}
                style={styles.secondaryButton}
                disabled={loading || !newsText}
              >
                Reset Fields
              </button>
              <button
                type="submit"
                style={styles.primaryButton}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <RefreshCw
                      size={16}
                      className="spin-animation"
                      style={{ marginRight: "8px" }}
                    />
                    Analyzing with BERT...
                  </>
                ) : (
                  "Evaluate Text Authenticity"
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Results Analysis Panel Render Conditionals Layout Box */}
        {result && (
          <section style={{ ...styles.card, ...styles.resultCard }}>
            <h2 style={styles.sectionHeading}>
              <BarChart2 size={18} style={{ marginRight: "8px" }} />
              Analysis Matrix Results
            </h2>

            <div style={styles.resultBadgeContainer}>
              {result.prediction === "Fake News" ? (
                <div style={{ ...styles.badge, ...styles.badgeFake }}>
                  <AlertTriangle size={24} style={{ marginRight: "10px" }} />
                  <div>
                    <div style={styles.badgeLabel}>Classification Verdict</div>
                    <div style={styles.badgeValue}>POTENTIALLY FAKE NEWS</div>
                  </div>
                </div>
              ) : (
                <div style={{ ...styles.badge, ...styles.badgeReal }}>
                  <CheckCircle size={24} style={{ marginRight: "10px" }} />
                  <div>
                    <div style={styles.badgeLabel}>Classification Verdict</div>
                    <div style={styles.badgeValue}>VERIFIED REAL NEWS</div>
                  </div>
                </div>
              )}

              <div style={styles.confidenceScoreBox}>
                <div style={styles.confidenceTitle}>Confidence Level</div>
                <div style={styles.confidenceValue}>{result.confidence}%</div>
              </div>
            </div>

            {/* Matrix Probability Bar Layout Configurations Processing Blocks Elements */}
            <div style={styles.progressSection}>
              <h3 style={styles.progressHeading}>
                AI Core Distribution Probability Metrics:
              </h3>

              <div style={styles.progressRow}>
                <span style={styles.progressLabel}>
                  Real Evaluation Weights
                </span>
                <div style={styles.progressBarBg}>
                  <div
                    style={{
                      ...styles.progressBarFillReal,
                      width: `${result.distribution.real_percentage}%`,
                    }}
                  />
                </div>
                <span style={styles.progressValueText}>
                  {result.distribution.real_percentage}%
                </span>
              </div>

              <div style={styles.progressRow}>
                <span style={styles.progressLabel}>
                  Fake Evaluation Weights
                </span>
                <div style={styles.progressBarBg}>
                  <div
                    style={{
                      ...styles.progressBarFillFake,
                      width: `${result.distribution.fake_percentage}%`,
                    }}
                  />
                </div>
                <span style={styles.progressValueText}>
                  {result.distribution.fake_percentage}%
                </span>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Global Embedded Spin Utility Rules Injection */}
      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .spin-animation { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
}

// Inline Dashboard Professional CSS Styling Configurations Core Modules Objects
const styles = {
  container: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
    padding: "40px 20px",
    color: "#1e293b",
  },
  header: { textAlign: "center", marginBottom: "40px" },
  title: {
    fontSize: "2.2rem",
    fontWeight: "800",
    color: "#0f172a",
    margin: "12px 0 6px 0",
    letterSpacing: "-0.025em",
  },
  subtitle: { fontSize: "1rem", color: "#64748b", margin: 0 },
  mainContent: {
    maxWidth: "800px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "28px",
    boxShadow:
      "0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)",
    border: "1px solid #e2e8f0",
  },
  resultCard: { borderLeft: "6px solid #6366f1 animate-fade-in" },
  sectionHeading: {
    display: "flex",
    alignItems: "center",
    fontSize: "1.2rem",
    fontWeight: "700",
    color: "#334155",
    marginTop: 0,
    marginBottom: "20px",
    borderBottom: "1px solid #f1f5f9",
    paddingBottom: "12px",
  },
  // Find styles object at the bottom of frontend/src/App.js and update these specific keys:
  textarea: {
    width: "100%",
    height: "180px",
    padding: "16px",
    borderRadius: "10px",
    border: "2px solid #cbd5e1", // Stronger modern look border
    backgroundColor: "#ffffff", // Forces clean white solid background color field layer
    color: "#0f172a", // High contrast deep black/slate text color definition
    fontSize: "1rem",
    lineHeight: "1.5", // Added readability pacing distance limits
    resize: "vertical",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "16px",
  },
  primaryButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#6366f1",
    color: "#ffffff",
    padding: "12px 24px",
    borderRadius: "8px",
    border: "none",
    fontSize: "0.95rem",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
  },
  secondaryButton: {
    backgroundColor: "#f1f5f9",
    color: "#475569",
    padding: "12px 24px",
    borderRadius: "8px",
    border: "none",
    fontSize: "0.95rem",
    fontWeight: "600",
    cursor: "pointer",
  },
  errorBanner: {
    padding: "12px 16px",
    backgroundColor: "#fef2f2",
    borderLeft: "4px solid #ef4444",
    color: "#991b1b",
    borderRadius: "6px",
    fontSize: "0.9rem",
    marginTop: "14px",
    fontWeight: "500",
  },
  resultBadgeContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "16px",
    marginBottom: "28px",
    marginTop: "10px",
  },
  badge: {
    flex: "2",
    display: "flex",
    alignItems: "center",
    padding: "16px 20px",
    borderRadius: "12px",
    color: "#ffffff",
    minWidth: "240px",
  },
  badgeFake: {
    backgroundColor: "#dc2626",
    boxShadow: "0 4px 12px rgba(220, 38, 38, 0.25)",
  },
  badgeReal: {
    backgroundColor: "#16a34a",
    boxShadow: "0 4px 12px rgba(22, 163, 74, 0.25)",
  },
  badgeLabel: {
    fontSize: "0.8rem",
    textTransform: "uppercase",
    opacity: 0.85,
    fontWeight: "600",
    letterSpacing: "0.05em",
  },
  badgeValue: { fontSize: "1.3rem", fontWeight: "800", marginTop: "2px" },
  confidenceScoreBox: {
    flex: "1",
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "16px",
    textAlign: "center",
    minWidth: "120px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  confidenceTitle: { fontSize: "0.85rem", color: "#64748b", fontWeight: "600" },
  confidenceValue: {
    fontSize: "1.8rem",
    fontWeight: "800",
    color: "#0f172a",
    marginTop: "2px",
  },
  progressSection: {
    backgroundColor: "#f8fafc",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
  },
  progressHeading: {
    fontSize: "0.95rem",
    fontWeight: "700",
    color: "#475569",
    marginTop: 0,
    marginBottom: "16px",
  },
  progressRow: {
    display: "flex",
    alignItems: "center",
    marginBottom: "12px",
    gap: "12px",
  },
  progressLabel: {
    width: "160px",
    fontSize: "0.9rem",
    color: "#475569",
    fontWeight: "500",
  },
  progressBarBg: {
    flex: 1,
    height: "12px",
    backgroundColor: "#e2e8f0",
    borderRadius: "9999px",
    overflow: "hidden",
    position: "relative",
  },
  progressBarFillReal: {
    height: "100%",
    backgroundColor: "#16a34a",
    borderRadius: "9999px",
    transition: "width 0.6s ease-out",
  },
  progressBarFillFake: {
    height: "100%",
    backgroundColor: "#dc2626",
    borderRadius: "9999px",
    transition: "width 0.6s ease-out",
  },
  progressValueText: {
    width: "50px",
    textAlign: "right",
    fontSize: "0.9rem",
    fontWeight: "700",
    color: "#334155",
  },
};

export default App;
