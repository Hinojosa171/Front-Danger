import React from "react";

const StatsBar = ({ stats }) => {
  const alertasHoy = stats?.alertas_hoy || 0;
  const totalReconocidos = stats?.total_reconocidos || 0;
  const totalFiltrados = stats?.total_filtrados_vad || 0;

  return (
    <div style={styles.container}>
      <div style={styles.statCard}>
        <div style={styles.statLabel}>Alertas hoy</div>
        <div
          style={{
            ...styles.statValue,
            color: alertasHoy > 0 ? "#E24B4A" : "#639922",
          }}
        >
          {alertasHoy}
        </div>
      </div>

      <div style={styles.statCard}>
        <div style={styles.statLabel}>Reconocidos hoy</div>
        <div style={{ ...styles.statValue, color: "#639922" }}>
          {totalReconocidos}
        </div>
      </div>

      <div style={styles.statCard}>
        <div style={styles.statLabel}>Filtrados VAD</div>
        <div style={{ ...styles.statValue, color: "#888780" }}>
          {totalFiltrados}
        </div>
      </div>

      <div style={styles.statCard}>
        <div style={styles.statLabel}>Estado</div>
        <div style={styles.uptimeGroup}>
          <div style={styles.uptimeDot} />
          <span style={styles.uptimeText}>Activo</span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    gridArea: "stats",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "1rem",
    padding: "1.5rem",
    backgroundColor: "#161616",
    borderTop: "1px solid #2a2a2a",
  },
  statCard: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    padding: "1rem",
    backgroundColor: "rgba(22, 22, 22, 0.5)",
    border: "1px solid #2a2a2a",
    borderRadius: "8px",
  },
  statLabel: {
    fontSize: "11px",
    color: "#888780",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  statValue: {
    fontSize: "24px",
    fontWeight: "700",
    fontFamily: "'Courier New', monospace",
    color: "#e8e8e0",
  },
  uptimeGroup: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "18px",
  },
  uptimeDot: {
    width: "9px",
    height: "9px",
    borderRadius: "50%",
    backgroundColor: "#639922",
    animation: "pulse 2s ease-in-out infinite",
  },
  uptimeText: {
    color: "#639922",
    fontWeight: "600",
  },
};

export default StatsBar;
