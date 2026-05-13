import React, { useMemo } from "react";

const StatusBar = ({ isAlert, alertasHoy, ultimaDeteccion }) => {
  const timeAgo = useMemo(() => {
    if (!ultimaDeteccion) return "Nunca";

    const timestamp = new Date(ultimaDeteccion);
    const now = new Date();
    const diffMs = now - timestamp;
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);

    if (diffSecs < 60) return "hace unos segundos";
    if (diffMins < 60) return `hace ${diffMins} min`;
    if (diffHours < 24) return `hace ${diffHours} h`;
    return `hace ${Math.floor(diffHours / 24)} d`;
  }, [ultimaDeteccion]);

  return (
    <div style={styles.container}>
      <div style={styles.statusGroup}>
        <div
          style={{
            ...styles.statusDot,
            backgroundColor: isAlert ? "#E24B4A" : "#639922",
            animation: isAlert
              ? "dotPulse 0.45s ease-in-out infinite"
              : "pulse 2s ease-in-out infinite",
          }}
        />
        <span style={styles.statusText}>
          {isAlert ? "⚠️ INTRUSO DETECTADO" : "Escuchando — sin amenaza"}
        </span>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0rem 1rem",
    backgroundColor: "#161616",
    borderBottom: "1px solid #2a2a2a",
    gap: "2rem",
    flexWrap: "wrap",
  },
  statusGroup: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  },
  statusDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    flexShrink: 0,
  },
  statusText: {
    fontSize: "11px",
    fontWeight: "500",
    color: "#e8e8e0",
    lineHeight: "1",
  },
  badgesGroup: {
    display: "flex",
    gap: "2rem",
    fontSize: "12px",
  },
  badge: {
    display: "flex",
    gap: "0.5rem",
    color: "#888780",
  },
  badgeLabel: {
    color: "#888780",
  },
  badgeValue: {
    color: "#e8e8e0",
    fontFamily: "'Courier New', monospace",
  },
};

export default StatusBar;
