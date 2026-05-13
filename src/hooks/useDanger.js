import { useState, useEffect } from "react";

const API = "http://localhost:5000";

export const useDanger = () => {
  const [isAlert, setIsAlert] = useState(false);
  const [estado, setEstado] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [personas, setPersonas] = useState([]);
  const [stats, setStats] = useState(null);
  const [transcripcionActual, setTranscripcionActual] = useState("");
  const [dbValue, setDbValue] = useState("-42");
  const [error, setError] = useState(null);
  const [consecutiveErrors, setConsecutiveErrors] = useState(0);

  // Fetch /personas solo una vez al montar
  useEffect(() => {
    const fetchPersonas = async () => {
      try {
        const res = await fetch(`${API}/personas`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setPersonas(data || []);
        setConsecutiveErrors(0);
      } catch (err) {
        console.warn("Error fetching personas:", err);
      }
    };

    fetchPersonas();
  }, []);

  // Polling /estado cada 1000ms
  useEffect(() => {
    const fetchEstado = async () => {
      try {
        const res = await fetch(`${API}/estado`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setEstado(data);
        setIsAlert(data.es_intruso_activo || false);
        setConsecutiveErrors(0);
        if (error) setError(null); // Limpiar error si se reconecta
      } catch (err) {
        console.warn("Error fetching estado:", err);
        setConsecutiveErrors((prev) => prev + 1);
        if (consecutiveErrors >= 2) {
          setError("Backend desconectado");
        }
      }
    };

    fetchEstado();
    const interval = setInterval(fetchEstado, 1000);
    return () => clearInterval(interval);
  }, [consecutiveErrors, error]);

  // Polling /historial?limit=20 cada 3000ms
  useEffect(() => {
    const fetchHistorial = async () => {
      try {
        const res = await fetch(`${API}/historial?limit=20`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setHistorial(data || []);

        // Extraer última transcripción
        if (data && data.length > 0) {
          const ultima = data[0];
          if (ultima.transcripcion) {
            setTranscripcionActual(ultima.transcripcion);
          }
        }
      } catch (err) {
        console.warn("Error fetching historial:", err);
      }
    };

    fetchHistorial();
    const interval = setInterval(fetchHistorial, 3000);
    return () => clearInterval(interval);
  }, []);

  // Polling /historial/stats cada 5000ms
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`${API}/historial/stats`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.warn("Error fetching stats:", err);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  // Calcular dB animado localmente
  useEffect(() => {
    let t = 0;
    let animationId;

    const animate = () => {
      t += 0.1;
      const dbRaw = isAlert
        ? -18 + Math.sin(t) * 7
        : -42 + Math.sin(t * 0.5) * 3;
      setDbValue(Math.round(dbRaw));
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isAlert]);

  return {
    isAlert,
    estado,
    historial,
    personas,
    stats,
    transcripcionActual,
    dbValue,
    error,
  };
};
