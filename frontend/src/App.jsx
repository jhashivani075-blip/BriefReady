
import { useState, useEffect } from "react";
import {
  Sparkles,
  LayoutDashboard,
  FileText,
  CheckCircle2,
  CircleHelp,
  AlertCircle,
  MessageCircleQuestion,
  WandSparkles,
  ClipboardCopy,
  Check,
  FilePenLine,
  FilePlus2,
  Trash2,
  LoaderCircle,
  RefreshCw,
  WifiOff
} from "lucide-react";

import "./App.css";

const API_URL = "https://briefready-1haq.onrender.com";

function App() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("Connecting...");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const [finalBrief, setFinalBrief] = useState({
    overview: "",
    clear: "",
    unclear: "",
    missing: "",
    questions: ""
  });

  const loadingMessages = [
    "Reading your client message...",
    "Identifying project requirements...",
    "Checking unclear requirements...",
    "Finding missing information...",
    "Preparing your structured brief..."
  ];

  async function checkConnection() {
    setStatus("Connecting...");

    try {
      const response = await fetch(`${API_URL}/`);

      if (!response.ok) {
        throw new Error("Connection failed");
      }

      setStatus("Backend connected");
    } catch {
      setStatus("Backend disconnected");
    }
  }

  useEffect(() => {
    checkConnection();
  }, []);

  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      setLoadingStep((previous) =>
        (previous + 1) % loadingMessages.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [loading]);

  const formatList = (items) =>
    items?.length
      ? items.map((item) => `• ${item}`).join("\n")
      : "Not specified";

  function handleSampleMessage() {
    setMessage(`Hi! I'm starting a small handmade jewellery business and need a modern, elegant e-commerce website.

I want a homepage, product catalogue, shopping cart, and contact page. The website should have a pastel colour theme and work well on mobile phones.

Customers should be able to place orders online. I'm not sure yet whether I want online payments or cash on delivery.

My budget is ₹25,000, and I'd like the website to be ready within 3 weeks. I'll provide the product photos and logo.

I'd also like some extra features to make the website more engaging. Please suggest what would work best.`);

    setError("");
    setResults(null);
    setCopied(false);
  }

  function handleClearMessage() {
    setMessage("");
    setError("");
    setResults(null);
    setCopied(false);
  }

  async function handleAnalyze() {
    if (!message.trim()) {
      setError("Please enter a client message.");
      return;
    }

    setLoading(true);
    setLoadingStep(0);
    setError("");
    setResults(null);
    setCopied(false);

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
      });

      if (!response.ok) {
        throw new Error(
          "AI analysis could not be completed. Please try again."
        );
      }

      const data = await response.json();

      if (
        !Array.isArray(data.clear) ||
        !Array.isArray(data.unclear) ||
        !Array.isArray(data.missing) ||
        !Array.isArray(data.questions)
      ) {
        throw new Error(
          "The AI returned an unexpected response. Please retry."
        );
      }

      setResults(data);
      setStatus("Backend connected");

      setFinalBrief({
        overview: data.message || message,
        clear: formatList(data.clear),
        unclear: formatList(data.unclear),
        missing: formatList(data.missing),
        questions: formatList(data.questions)
      });

    } catch (error) {
      if (error instanceof TypeError) {
        setError(
          "Unable to connect to the backend. Check your connection and make sure the backend is running."
        );
        setStatus("Backend disconnected");
      } else {
        setError(
          error.message || "Something went wrong. Please try again."
        );
      }

      console.error("Analysis error:", error);

    } finally {
      setLoading(false);
    }
  }

  function handleSectionChange(section, value) {
    setFinalBrief((previous) => ({
      ...previous,
      [section]: value
    }));

    setCopied(false);
  }

  async function handleCopyBrief() {
    const completeBrief = `
PROJECT OVERVIEW

${finalBrief.overview}

CONFIRMED REQUIREMENTS

${finalBrief.clear}

UNCLEAR REQUIREMENTS

${finalBrief.unclear}

MISSING INFORMATION

${finalBrief.missing}

QUESTIONS FOR CLIENT

${finalBrief.questions}
    `.trim();

    try {
      await navigator.clipboard.writeText(completeBrief);

      setCopied(true);
      setTimeout(() => setCopied(false), 2500);

    } catch {
      alert("Unable to copy brief. Please try again.");
    }
  }

  const analysisSections = [
    {
      title: "Clear Requirements",
      key: "clear",
      icon: CheckCircle2,
      empty: "No clear requirements found"
    },
    {
      title: "Unclear Requirements",
      key: "unclear",
      icon: CircleHelp,
      empty: "No unclear requirements found"
    },
    {
      title: "Missing Information",
      key: "missing",
      icon: AlertCircle,
      empty: "No missing information found"
    },
    {
      title: "Questions to Ask Client",
      key: "questions",
      icon: MessageCircleQuestion,
      empty: "No questions suggested"
    }
  ];

  const briefSections = [
    {
      key: "overview",
      title: "Project Overview",
      icon: FileText
    },
    {
      key: "clear",
      title: "Confirmed Requirements",
      icon: CheckCircle2
    },
    {
      key: "unclear",
      title: "Unclear Requirements",
      icon: CircleHelp
    },
    {
      key: "missing",
      title: "Missing Information",
      icon: AlertCircle
    },
    {
      key: "questions",
      title: "Questions for Client",
      icon: MessageCircleQuestion
    }
  ];

  return (
    <div className="app">

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={22} />
          </div>
          <h2>BriefReady</h2>
        </div>

        <div className="nav-active">
          <LayoutDashboard size={19} />
          Analyze Brief
        </div>

        <div className="connection-status">

          <div className="status-heading">

            <span
              className={`status-dot ${
                status === "Backend connected"
                  ? "online"
                  : status === "Backend disconnected"
                  ? "offline"
                  : "connecting"
              }`}
            />

            <span>
              {status === "Backend connected"
                ? "System Online"
                : status === "Backend disconnected"
                ? "System Offline"
                : "Connecting..."}
            </span>

          </div>

          <p>Backend service status</p>

          {status === "Backend disconnected" && (
            <button
              className="secondary-button"
              onClick={checkConnection}
            >
              <RefreshCw size={14} />
              Reconnect
            </button>
          )}

        </div>

      </aside>

      <main className="main">

        <div className="page-heading">
          <span className="section-tag">WORKSPACE</span>
          <h1>Analyze Client Brief</h1>
          <p>
            Turn client messages into structured project requirements.
          </p>
        </div>

        <section className="input-card">

          <div className="input-heading">

            <div>
              <span className="section-tag">START HERE</span>
              <h2>Client Message</h2>
              <p>
                Paste the conversation or project request
                received from your client.
              </p>
            </div>

            <div className="input-icon">
              <FilePenLine size={24} />
            </div>

          </div>

          <textarea
            className="client-input"
            placeholder="Hi, I'm looking for a freelancer to build..."
            value={message}
            disabled={loading}
            onChange={(e) => {
              setMessage(e.target.value);
              setError("");
            }}
          />

          <div className="input-footer">

            <div className="message-actions">

              <button
                type="button"
                className="secondary-button"
                onClick={handleSampleMessage}
                disabled={loading}
              >
                <FilePlus2 size={16} />
                Sample Message
              </button>

              <button
                type="button"
                className="secondary-button clear-button"
                onClick={handleClearMessage}
                disabled={loading || !message.trim()}
              >
                <Trash2 size={16} />
                Clear
              </button>

            </div>

            <button
              type="button"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? (
                <LoaderCircle size={18} className="spin-icon" />
              ) : (
                <WandSparkles size={18} />
              )}

              {loading ? "Analyzing..." : "Analyze Brief"}
            </button>

          </div>

          <p className="character-count">
            {message.length} characters
          </p>

          {/* Error Handling */}

          {error && (
            <div className="error-panel" role="alert">

              <div className="error-panel-icon">
                {status === "Backend disconnected" ? (
                  <WifiOff size={22} />
                ) : (
                  <AlertCircle size={22} />
                )}
              </div>

              <div className="error-panel-content">

                <h3>
                  {!message.trim()
                    ? "Message required"
                    : "Analysis failed"}
                </h3>

                <p>{error}</p>

                {message.trim() && (
                  <button
                    type="button"
                    className="retry-button"
                    onClick={handleAnalyze}
                    disabled={loading}
                  >
                    <RefreshCw size={15} />
                    Try Again
                  </button>
                )}

              </div>

            </div>
          )}

        </section>

        <div className="analysis-heading">
          <Sparkles size={21} />
          <h2>AI Analysis</h2>
        </div>

        {/* Loading Animation */}

        {loading && (
          <div className="analysis-loader" role="status">

            <div className="loader-circle">
              <LoaderCircle size={32} className="spin-icon" />
            </div>

            <h3>Analyzing your brief</h3>

            <p className="loader-message">
              {loadingMessages[loadingStep]}
            </p>

            <div className="loader-track">
              <div className="loader-progress"></div>
            </div>

            <p className="loader-hint">
              Please wait while AI processes your message.
            </p>

          </div>
        )}

        {/* Analysis Result Cards */}

        {!loading && (
          <div className="results">

            {analysisSections.map((section) => {
              const Icon = section.icon;

              return (
                <div
                  className={`result-card ${section.key}`}
                  key={section.key}
                >

                  <div className="result-heading">

                    <div className="result-icon">
                      <Icon size={21} />
                    </div>

                    <h3>{section.title}</h3>

                  </div>

                  {!results ? (
                    <p className="empty-state">
                      Awaiting analysis
                    </p>
                  ) : results[section.key]?.length > 0 ? (
                    <ul>
                      {results[section.key].map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="empty-state">
                      {section.empty}
                    </p>
                  )}

                </div>
              );
            })}

          </div>
        )}

        {/* Editable Final Brief */}

        {results && (
          <section className="final-brief">

            <div className="brief-header">
              <span className="section-tag">READY TO EDIT</span>
              <h2>Final Project Brief</h2>
              <p>
                Review and customize each section before
                sharing with your client.
              </p>
            </div>

            <div className="brief-sections">

              {briefSections.map((section, index) => {
                const Icon = section.icon;

                return (
                  <div className="brief-section" key={section.key}>

                    <div className="brief-section-heading">

                      <div className="brief-section-icon">
                        <Icon size={19} />
                      </div>

                      <h3>{section.title}</h3>

                      <span className="section-number">
                        0{index + 1}
                      </span>

                    </div>

                    <textarea
                      className="section-editor"
                      value={finalBrief[section.key]}
                      onChange={(e) =>
                        handleSectionChange(
                          section.key,
                          e.target.value
                        )
                      }
                      rows={Math.max(
                        3,
                        finalBrief[section.key].split("\n").length + 1
                      )}
                    />

                  </div>
                );
              })}

            </div>

            <div className="brief-footer">

              <p>
                <Sparkles size={17} />
                Your brief is ready to share.
              </p>

              <button onClick={handleCopyBrief}>
                {copied ? (
                  <Check size={18} />
                ) : (
                  <ClipboardCopy size={18} />
                )}

                {copied ? "Copied!" : "Copy Full Brief"}
              </button>

            </div>

          </section>
        )}

      </main>

    </div>
  );
}

export default App;
