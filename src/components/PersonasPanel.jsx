import React from "react";

const PersonasPanel = ({ personas }) => {
  const avatarColors = ["#1a3a5c", "#1a3a1a", "#3a2a0a"];

  const getInitials = (nombre) => {
    return nombre
      .split(" ")
      .slice(0, 2)
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div style={styles.container}>
      <div style={styles.title}>Voces autorizadas</div>

      <div style={styles.content}>
        {personas && personas.length > 0 ? (
          personas.map((persona, idx) => (
            <div key={persona.id || idx} style={styles.personaItem}>
              <div
                style={{
                  ...styles.avatar,
                  backgroundColor: avatarColors[idx % avatarColors.length],
                }}
              >
                {getInitials(persona.nombre)}
              </div>

              <div style={styles.personaInfo}>
                <div style={styles.personaNombre}>{persona.nombre}</div>
                <div style={styles.personaDesc}>
                  {persona.descripcion_voz || "Sin descripción"}
                </div>
              </div>

              <div style={styles.badge}>Activa</div>
            </div>
          ))
        ) : (
          <div style={styles.loadingText}>Cargando...</div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    gridArea: "personas",
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    backgroundColor: "#161616",
    border: "1px solid #2a2a2a",
    borderRadius: "10px",
    padding: "1rem",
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
    gap: "0.75rem",
    maxHeight: "300px",
    overflowY: "auto",
  },
  personaItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    padding: "0.5rem",
    borderRadius: "6px",
    backgroundColor: "rgba(26, 26, 26, 0.5)",
    transition: "background-color 0.2s ease",
  },
  avatar: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: "700",
    color: "#e8e8e0",
    flexShrink: 0,
  },
  personaInfo: {
    flex: 1,
    minWidth: "0",
  },
  personaNombre: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#e8e8e0",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  personaDesc: {
    fontSize: "11px",
    color: "#888780",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  badge: {
    fontSize: "10px",
    padding: "0.25rem 0.5rem",
    borderRadius: "3px",
    backgroundColor: "#0a3a0a",
    color: "#639922",
    fontWeight: "600",
    whiteSpace: "nowrap",
    flexShrink: 0,
  },
  loadingText: {
    fontSize: "13px",
    color: "#888780",
    textAlign: "center",
    padding: "1rem",
    fontStyle: "italic",
  },
};

export default PersonasPanel;
