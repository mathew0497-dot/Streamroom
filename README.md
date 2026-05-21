# 🎙️ StreamRoom v2 — VDO.Ninja + Active Speaker

Video real por VDO.Ninja (sin WebRTC propio) · Detección de voz propia · Widgets para OBS

---

## 🚀 Deploy en Railway (gratis, HTTPS automático)

1. Crea cuenta en https://railway.app
2. "New Project" → "Deploy from GitHub repo"
3. Conecta tu repo (sube esta carpeta a GitHub primero)
4. Railway detecta Node.js automáticamente y ejecuta `npm start`
5. En Settings → Networking → "Generate Domain" → obtienes `https://tu-app.up.railway.app`

**O local para pruebas:**
```bash
npm install
npm start
# → http://localhost:3000
```

---

## 📋 Flujo de uso

### El streamer (tú):
1. Abre `https://tu-app.up.railway.app`
2. Crea sala → entra con tu nombre
3. Te aparece un botón verde **"Abrir en VDO.Ninja ↗"** → ábrelo en otra pestaña y permite cámara
4. En tu panel ves **tu URL de widget** con slider de grow%
5. Copias esa URL → OBS → Browser Source

### Cada invitado:
1. Recibe tu link de invitación
2. Entra, pone su nombre
3. Abre VDO.Ninja en otra pestaña
4. Tú ves su tarjeta aparecer con **su URL para OBS** + slider grow%
5. Copias su URL → OBS → Browser Source

---

## 🎯 URLs de widget

Cada widget es una Browser Source independiente en OBS:
```
https://tu-app.up.railway.app/camera.html?r=SALA&u=USERID&grow=25
```

Parámetros:
| Param | Default | Descripción |
|-------|---------|-------------|
| `grow` | 25 | % de crecimiento al hablar (0–100) |
| `speed` | 380 | Velocidad de animación en ms |
| `name` | true | Poner `false` para ocultar el nombre |
| `audio` | true | Poner `false` para silenciar el audio del widget |

---

## 📁 Archivos

```
streamroom/
├── server.js          ← Solo Socket.io: salas + eventos de voz
├── package.json
└── public/
    ├── index.html     ← Landing: crear/unirse
    ├── room.html      ← Sala: link VDO.Ninja + URLs de widgets
    └── camera.html    ← Widget OBS: iframe VDO.Ninja + escala al hablar
```

---

## ⚙️ Ajustar sensibilidad del micrófono

En `room.html`, busca:
```js
const THR  = 22;   // 0-255 · más alto = menos sensible
const HOLD = 800;  // ms de silencio antes de "dejar de hablar"
```
