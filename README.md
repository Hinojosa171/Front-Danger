# DANGER Frontend

Sistema de Seguridad por Reconocimiento de Voz - Frontend React

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm start
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

El servidor de desarrollo se recarga automáticamente cuando haces cambios.

## Build

```bash
npm run build
```

Compila la aplicación para producción en la carpeta `build/`.

## Configuración

La aplicación espera que el backend esté disponible en `http://localhost:5000`.

### Endpoints requeridos del backend:

- `GET /estado` - Estado actual del sistema y alertas
- `GET /historial?limit=20` - Historial de eventos
- `GET /historial/stats` - Estadísticas
- `GET /personas` - Lista de voces autorizadas

## Características

- ✨ Cráneo animado que reacciona a alertas
- 🔊 Monitor de audio en tiempo real (52 barras)
- 📊 Estadísticas en vivo
- 👥 Panel de voces autorizadas
- 📜 Historial de eventos
- 🎨 Diseño dark mode futurista

## Componentes

- **SkullDisplay**: Cráneo SVG animado
- **AudioMonitor**: Visualización de audio con barras animadas
- **StatusBar**: Estado del sistema y alertas
- **PersonasPanel**: Voces autorizadas
- **HistorialPanel**: Eventos recientes
- **StatsBar**: Estadísticas del sistema
- **useDanger**: Hook personalizado para polling de API

## Botones de demostración

Usa los botones en la esquina inferior derecha para cambiar entre modo normal y alerta.
