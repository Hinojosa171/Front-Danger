import React from "react";

const SkullDisplay = ({ isAlert }) => {
  return (
    <div style={styles.container}>
      <svg viewBox="0 0 260 260" width="280" height="280" style={styles.svg}>
        {/* 7. Huesos cruzados - AL FONDO (primero en código = atrás en SVG) */}
        <line
          x1="50"
          y1="50"
          x2="210"
          y2="190"
          stroke="#C8C7BC"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <line
          x1="210"
          y1="50"
          x2="50"
          y2="190"
          stroke="#C8C7BC"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Extremos de hueso */}
        <circle cx="50" cy="50" r="11" fill="#C8C7BC" />
        <circle cx="210" cy="190" r="11" fill="#C8C7BC" />
        <circle cx="210" cy="50" r="11" fill="#C8C7BC" />
        <circle cx="50" cy="190" r="11" fill="#C8C7BC" />

        {/* 1. Triángulo de fondo */}
        <polygon
          points="130,10 252,228 8,228"
          fill="#0d0d0d"
          stroke={isAlert ? "#E24B4A" : "#aa0000"}
          strokeWidth={isAlert ? "3" : "3"}
          className={isAlert ? "border-pulse" : ""}
          style={{
            animation: isAlert
              ? "borderPulse 0.5s ease-in-out infinite alternate"
              : "none",
          }}
        />

        {/* Defs para gradientes */}
        <defs>
          <radialGradient id="skullGradient" cx="40%" cy="40%">
            <stop offset="0%" stopColor="#F0EFE5" />
            <stop offset="100%" stopColor="#C8C7BC" />
          </radialGradient>
        </defs>

        {/* 2. Cráneo */}
        <ellipse cx="130" cy="115" rx="62" ry="57" fill="url(#skullGradient)" />

        {/* Brow ridge */}
        <ellipse cx="130" cy="86" rx="58" ry="18" fill="#C2C1B6" />

        {/* Pómulos */}
        <ellipse cx="84" cy="128" rx="18" ry="12" fill="#BFBEB3" />
        <ellipse cx="176" cy="128" rx="18" ry="12" fill="#BFBEB3" />

        {/* Fisuras en sienes */}
        <path
          d="M 75 105 Q 70 115 75 125"
          stroke="#A0A09A"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M 185 105 Q 190 115 185 125"
          stroke="#A0A09A"
          strokeWidth="1"
          fill="none"
        />

        {/* 3. Cavidad nasal */}
        <path d="M 130 110 L 125 122 L 130 128 L 135 122 Z" fill="#7a7a72" />
        <line
          x1="125"
          y1="122"
          x2="135"
          y2="122"
          stroke="#5a5a54"
          strokeWidth="1"
        />

        {/* 4. Cuencas oculares */}
        <ellipse cx="104" cy="107" rx="20" ry="17" fill="#1a1a18" />
        <ellipse cx="156" cy="107" rx="20" ry="17" fill="#1a1a18" />

        {/* Rim de sombra */}
        <ellipse
          cx="104"
          cy="107"
          rx="20"
          ry="17"
          fill="none"
          stroke="#8a8a82"
          strokeWidth="1.5"
        />
        <ellipse
          cx="156"
          cy="107"
          rx="20"
          ry="17"
          fill="none"
          stroke="#8a8a82"
          strokeWidth="1.5"
        />

        {/* 5. OJOS - ESTADO NORMAL */}
        {!isAlert && (
          <>
            {/* Ojo izquierdo - TIERNO */}
            <ellipse cx="104" cy="107" rx="12" ry="13" fill="#1a1205" />
            <ellipse cx="104" cy="107" rx="9" ry="10" fill="#3B2A00" />
            <ellipse cx="104" cy="107" rx="5.5" ry="6" fill="#0a0a0a" />
            <ellipse
              cx="107"
              cy="104"
              rx="3.5"
              ry="3"
              fill="white"
              opacity="0.85"
            />
            <ellipse
              cx="110"
              cy="110"
              rx="1.5"
              ry="1.2"
              fill="white"
              opacity="0.5"
            />

            {/* Ojo derecho - TIERNO */}
            <ellipse cx="156" cy="107" rx="12" ry="13" fill="#1a1205" />
            <ellipse cx="156" cy="107" rx="9" ry="10" fill="#3B2A00" />
            <ellipse cx="156" cy="107" rx="5.5" ry="6" fill="#0a0a0a" />
            <ellipse
              cx="159"
              cy="104"
              rx="3.5"
              ry="3"
              fill="white"
              opacity="0.85"
            />
            <ellipse
              cx="162"
              cy="110"
              rx="1.5"
              ry="1.2"
              fill="white"
              opacity="0.5"
            />

            {/* Cejas arqueadas HACIA ARRIBA */}
            <path
              d="M 85 95 Q 104 85 123 95"
              stroke="#8a8a7a"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 137 95 Q 156 85 175 95"
              stroke="#8a8a7a"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />

            {/* Ruborcitos */}
            <ellipse
              cx="75"
              cy="125"
              rx="11"
              ry="6"
              fill="#E8A0A0"
              opacity="0.35"
            />
            <ellipse
              cx="185"
              cy="125"
              rx="11"
              ry="6"
              fill="#E8A0A0"
              opacity="0.35"
            />
          </>
        )}

        {/* 5. OJOS - ESTADO ALERTA */}
        {isAlert && (
          <>
            {/* Ojo izquierdo - ROJO */}
            <ellipse
              cx="104"
              cy="107"
              rx="13"
              ry="12"
              fill="#E24B4A"
              className="eye-glow"
              style={{
                animation: "eyeGlow 0.5s ease-in-out infinite alternate",
              }}
            />
            <ellipse cx="104" cy="107" rx="3" ry="9" fill="#1a0000" />

            {/* Ojo derecho - ROJO */}
            <ellipse
              cx="156"
              cy="107"
              rx="13"
              ry="12"
              fill="#E24B4A"
              className="eye-glow"
              style={{
                animation: "eyeGlow 0.5s ease-in-out infinite alternate",
              }}
            />
            <ellipse cx="156" cy="107" rx="3" ry="9" fill="#1a0000" />

            {/* Cejas anguladas HACIA ABAJO */}
            <path
              d="M 85 100 L 104 92 L 123 100"
              stroke="#cc2200"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 137 100 L 156 92 L 175 100"
              stroke="#cc2200"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
          </>
        )}

        {/* 6. Mandíbula */}
        <path
          d="M 75 145 Q 130 160 185 145"
          stroke="#D4D3C8"
          strokeWidth="8"
          fill="#D4D3C8"
          strokeLinecap="round"
        />

        {/* Dientes */}
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 85 + i * 18;
          return (
            <g key={`tooth-${i}`}>
              <rect
                x={x}
                y="145"
                width="12"
                height="15"
                rx="2.5"
                fill="#ECEBD8"
                stroke="#C0BFB4"
                strokeWidth="0.5"
              />
              {i < 4 && (
                <rect x={x + 12} y="145" width="2" height="15" fill="#1a1a1a" />
              )}
            </g>
          );
        })}

        {/* 8. Texto DANGER! */}
        <text
          x="130"
          y="214"
          textAnchor="middle"
          fontSize="32"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
          fill={isAlert ? "#E24B4A" : "#cc0000"}
          style={{
            letterSpacing: "3px",
            animation: isAlert
              ? "textPulse 0.5s ease-in-out infinite alternate"
              : "none",
          }}
          className={isAlert ? "text-pulse" : ""}
        >
          DANGER!
        </text>
      </svg>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gridArea: "skull",
    padding: "2rem",
    minHeight: "60vh",
  },
  svg: {
    filter: "drop-shadow(0 0 20px rgba(230, 75, 74, 0.3))",
  },
};

export default SkullDisplay;
