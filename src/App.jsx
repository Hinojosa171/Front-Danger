import React, { useState, useEffect } from "react";
import { useDanger } from "./hooks/useDanger";
import SkullDisplay from "./components/SkullDisplay";
import AudioMonitor from "./components/AudioMonitor";
import StatusBar from "./components/StatusBar";

import StatsBar from "./components/StatsBar";

const App = () => {
  const {
    isAlert,
    estado,
    historial,
    personas,
    stats,
    transcripcionActual,
    error,
  } = useDanger();
  const [demoMode, setDemoMode] = useState(false);

  // Inyectar animaciones CSS en <head> al montar
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes eyeGlow {
        0% { fill: #E24B4A; }
        100% { fill: #F09595; }
      }

      @keyframes borderPulse {
        0% { stroke: #E24B4A; stroke-width: 3; }
        100% { stroke: #F7C1C1; stroke-width: 6; }
      }

      @keyframes textPulse {
        0% { fill: #E24B4A; }
        100% { fill: #FCEBEB; }
      }

      @keyframes dotPulse {
        0% { opacity: 1; transform: scale(1); }
        100% { opacity: 0.4; transform: scale(1.5); }
      }

      @keyframes barAlert {
        0% { background: #E24B4A; }
        100% { background: #F7C1C1; }
      }

      @keyframes blinkAlert {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.6; }
      }

      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.6; }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const showAlert = demoMode || isAlert;
  const ultimaDeteccion =
    historial && historial.length > 0 ? historial[0].timestamp : null;

  return (
    <div style={styles.root}>
      {/* Banner de alerta */}
      {showAlert && (
        <div style={styles.alertBanner}>
          ⚠️ SISTEMA DANGER — INTRUSO DETECTADO ⚠️
        </div>
      )}

      {/* Header - OCULTO */}
      <header style={{ ...styles.header, display: "none" }}>
        <div style={styles.logo}>🔒 DANGER</div>
        <StatusBar
          isAlert={showAlert}
          alertasHoy={estado?.alertas_hoy}
          ultimaDeteccion={ultimaDeteccion}
        />
      </header>

      {/* Contenido principal con grid */}
      <div style={styles.mainContent}>
        <SkullDisplay isAlert={showAlert} />

        <AudioMonitor
          isAlert={showAlert}
          transcripcion={transcripcionActual}
          dbValue={estado?.db_value || "-42"}
        />
      </div>

      {false && <StatsBar stats={stats} />}

      {/* Banner de error - OCULTO */}
      {false && error && <div style={styles.errorBanner}>{error}</div>}

      {/* Botones demo */}
      <div style={styles.demoButtons}>
        <button
          onClick={() => setDemoMode(false)}
          style={{
            ...styles.demoButton,
            borderColor: !demoMode ? "#639922" : "#2a2a2a",
            color: !demoMode ? "#639922" : "#666",
          }}
        >
          ● Normal
        </button>
        <button
          onClick={() => setDemoMode(true)}
          style={{
            ...styles.demoButton,
            borderColor: demoMode ? "#E24B4A" : "#2a2a2a",
            color: demoMode ? "#E24B4A" : "#666",
          }}
        >
          ⚠️ Alerta
        </button>
      </div>
    </div>
  );
};

const styles = {
  root: {
    width: "100%",
    minHeight: "100vh",
    display: "grid",
    gridTemplateRows: "auto auto 1fr auto",
    gridTemplateColumns: "1fr",
    gap: "0",
    backgroundColor: "#0d0d0d",
    position: "relative",
  },
  alertBanner: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#E24B4A",
    color: "#F0EFE5",
    padding: "0.75rem",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: "14px",
    zIndex: 1000,
    animation: "blinkAlert 0.6s ease-in-out infinite",
    letterSpacing: "1px",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0rem 1rem",
    backgroundColor: "#161616",
    borderBottom: "1px solid #2a2a2a",
    gap: "2rem",
    flexWrap: "wrap",
    marginTop: 0,
  },
  logo: {
    fontSize: "12px",
    fontWeight: "800",
    color: "#E24B4A",
    letterSpacing: "2px",
    fontFamily: "system-ui, sans-serif",
    lineHeight: "1",
  },
  mainContent: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gridTemplateRows: "auto auto",
    gridTemplateAreas: `
      "skull"
      "audio"
    `,
    gap: "1rem",
    padding: "1rem",
    overflow: "auto",
  },
  sidebar: {
    display: "none",
    flexDirection: "column",
    gap: "1rem",
    gridArea: "sidebar",
  },
  errorBanner: {
    backgroundColor: "#aa0000",
    color: "#F0EFE5",
    padding: "0.75rem 1.5rem",
    fontSize: "13px",
    borderTop: "1px solid #cc0000",
    textAlign: "center",
  },
  demoButtons: {
    position: "fixed",
    bottom: "2rem",
    right: "2rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    zIndex: 999,
  },
  demoButton: {
    padding: "0.5rem 0.75rem",
    borderRadius: "6px",
    border: "1px solid #2a2a2a",
    backgroundColor: "#1a1a1a",
    color: "#666",
    fontSize: "11px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    fontFamily: "system-ui, sans-serif",
  },

  // Media query para móvil (simulado con estilos inline en useEffect si es necesario)
};

// Agregar media query para responsive
const mediaQueryStyle = document.createElement("style");
mediaQueryStyle.innerHTML = `
  @media (max-width: 768px) {
    [style*="grid-template-columns: 1fr 280px"] {
      grid-template-columns: 1fr !important;
      grid-template-areas:
        "skull"
        "audio"
        "sidebar"
        !important;
    }

    [style*="display: grid"] {
      padding: 0.5rem !important;
    }

    [style*="gridArea"] {
      min-width: 0 !important;
    }
  }
`;

if (
  typeof window !== "undefined" &&
  !document.head.querySelector("style[data-media-query]")
) {
  mediaQueryStyle.setAttribute("data-media-query", "true");
  document.head.appendChild(mediaQueryStyle);
}

export default App;
