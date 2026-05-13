import React, { useMemo } from "react";

const HistorialPanel = ({ historial }) => {
  const timeAgo = (timestamp) => {
    const ts = new Date(timestamp);
    const now = new Date();
    const diffMs = now - ts;
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffSecs < 60) return "hace unos seg";
    if (diffMins < 60) return `hace ${diffMins} min`;
    if (diffHours < 24) return `hace ${diffHours} h`;
    return `hace ${diffDays} d`;
  };

  const getEventoIcon = (evento) => {
    if (evento.es_intruso) {
      return {
        icon: "⚠️",
        bgColor: "#2a0a0a",
        color: "#E24B4A",
      };
    } else if (evento.paso_vad && evento.persona_id) {
      return {
        icon: "✓",
        bgColor: "#0a1a0a",
        color: "#639922",
      };
    } else {
      return {
        icon: "~",
        bgColor: "#1a1a1a",
        color: "#888780",
      };
    }
  };

  const getTitulo = (evento) => {
    if (evento.es_intruso) return "Intruso detectado";
    if (evento.paso_vad && evento.persona_nombre)
      return `${evento.persona_nombre} reconocida`;
    return "Ruido filtrado";
  };

  const truncarTranscripcion = (text, max = 40) => {
    if (!text) return "—";
    return text.length > max ? text.substring(0, max) + "..." : text;
  };

  return (
    <div style={styles.container}>
      <div style={styles.title}>Eventos recientes</div>

      <div style={styles.content}>
        {historial && historial.length > 0 ? (
          historial.map((evento, idx) => {
            const iconInfo = getEventoIcon(evento);
            return (
              <div key={evento.id || idx} style={styles.eventoItem}>
                <div
                  style={{
                    ...styles.eventoIcon,
                    backgroundColor: iconInfo.bgColor,
                    color: iconInfo.color,
                  }}
                >
                  {iconInfo.icon}
                </div>

                <div style={styles.eventoInfo}>
                  <div style={styles.eventoTitulo}>{getTitulo(evento)}</div>
                  <div style={styles.eventoTranscripcion}>
                    {truncarTranscripcion(evento.transcripcion)}
                  </div>
                </div>

                <div style={styles.eventoTiempo}>
                  {timeAgo(evento.timestamp)}
                </div>
              </div>
            );
          })
        ) : (
          <div style={styles.emptyText}>Sin eventos registrados</div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    gridArea: "historial",
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    backgroundColor: "#161616",
    border: "1px solid #2a2a2a",
    borderRadius: "10px",
    padding: "1rem",
    maxHeight: "320px",
    minWidth: "0",
  },
  title: {
    fontSize: "12px",
    color: "#888780",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    overflowY: "auto",
    scrollbarWidth: "thin",
  },
  eventoItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.75rem",
    padding: "0.5rem",
    borderRadius: "6px",
    backgroundColor: "rgba(26, 26, 26, 0.5)",
    fontSize: "12px",
  },
  eventoIcon: {
    width: "30px",
    height: "30px",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    flexShrink: 0,
  },
  eventoInfo: {
    flex: 1,
    minWidth: "0",
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
  },
  eventoTitulo: {
    color: "#e8e8e0",
    fontSize: "12px",
    fontWeight: "500",
  },
  eventoTranscripcion: {
    color: "#888780",
    fontSize: "11px",
    fontStyle: "italic",
    whiteSpace: "normal",
    wordBreak: "break-word",
  },
  eventoTiempo: {
    color: "#888780",
    fontSize: "10px",
    whiteSpace: "nowrap",
    flexShrink: 0,
    fontFamily: "'Courier New', monospace",
  },
  emptyText: {
    fontSize: "13px",
    color: "#888780",
    textAlign: "center",
    padding: "2rem 1rem",
    fontStyle: "italic",
  },
};

export default HistorialPanel;
