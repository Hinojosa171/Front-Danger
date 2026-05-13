import React, { useEffect, useRef, useState } from "react";

const AudioMonitor = ({ isAlert, transcripcion, dbValue }) => {
  const [bars, setBars] = useState(Array(52).fill(0.15));
  const tRef = useRef(0);
  const animationIdRef = useRef(null);

  useEffect(() => {
    const animate = () => {
      tRef.current += 0.1;
      const t = tRef.current;

      const newBars = Array(52)
        .fill(0)
        .map((_, i) => {
          if (isAlert) {
            return (
              0.45 +
              0.5 *
                Math.abs(Math.sin(t + i * 0.35 + Math.sin(t * 1.3 + i * 0.15)))
            );
          } else {
            return (
              0.15 +
              0.28 *
                Math.abs(
                  Math.sin(t * 0.7 + i * 0.38 + Math.sin(t * 0.4 + i * 0.1)),
                )
            );
          }
        });

      setBars(newBars);
      animationIdRef.current = requestAnimationFrame(animate);
    };

    animationIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [isAlert]);

  const displayTranscripcion = transcripcion || "Esperando audio...";

  return (
    <div style={styles.container}>
      <div style={styles.barsContainer}>
        {bars.map((height, i) => (
          <div
            key={i}
            style={{
              ...styles.bar,
              height: `${height * 100}%`,
              backgroundColor: isAlert ? "#E24B4A" : "#639922",
              animation: isAlert
                ? "barAlert 0.5s ease-in-out infinite alternate"
                : "none",
            }}
          />
        ))}
      </div>

      <div style={{ ...styles.dbBadge, display: "none" }}>{dbValue} dB</div>

      <div
        style={{
          ...styles.transcripcion,
          backgroundColor: isAlert ? "#2a0a0a" : "#1a1a1a",
          color: isAlert ? "#E24B4A" : "#888780",
          borderColor: isAlert ? "#E24B4A" : "transparent",
          borderWidth: isAlert ? "1px" : "0px",
        }}
      >
        <em>{displayTranscripcion}</em>
      </div>
    </div>
  );
};

const styles = {
  container: {
    gridArea: "audio",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    padding: "1.5rem",
    backgroundColor: "#161616",
    borderTop: "1px solid #2a2a2a",
    borderBottom: "1px solid #2a2a2a",
  },
  barsContainer: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    gap: "2.5px",
    height: "120px",
  },
  bar: {
    width: "4px",
    borderRadius: "2px",
    transition: "background-color 0.1s ease-out",
  },
  dbBadge: {
    position: "absolute",
    top: "1.5rem",
    right: "1.5rem",
    fontSize: "12px",
    fontFamily: "'Courier New', monospace",
    backgroundColor: "#1a1a1a",
    border: "1px solid #2a2a2a",
    padding: "0.5rem 0.75rem",
    borderRadius: "4px",
    color: "#e8e8e0",
  },
  transcripcion: {
    padding: "0.75rem 1rem",
    borderRadius: "6px",
    fontSize: "13px",
    fontStyle: "italic",
    fontFamily: "system-ui, sans-serif",
    wordWrap: "break-word",
    whiteSpace: "pre-wrap",
    maxHeight: "60px",
    overflow: "hidden",
    transition: "all 0.3s ease",
  },
};

export default AudioMonitor;
