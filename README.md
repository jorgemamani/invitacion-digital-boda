# Invitación digital de boda

Invitación web moderna (React + Vite + TypeScript + Tailwind) con sobre de bienvenida, countdown, carruseles, modales, música y RSVP personalizado por URL.

## Cómo correr

```bash
npm install
npm run dev
```

## Personalización por URL

```
http://localhost:5173/?title=Flia%20Mamani&personas=2
```

| Parámetro | Alias | Descripción |
|-----------|-------|-------------|
| `title` | `familia`, `nombre` | Nombre de la familia / invitado |
| `personas` | `cantidad`, `guests` | Cupo máximo en el formulario RSVP |

Si falta `title` o `personas` (o son inválidos), se oculta el bloque “Invitación para / cupo” y solo se muestra el texto de bienvenida + **Ingresar**.

## Datos centralizados

Editá todo en:

`src/config/wedding.ts`

- Nombres de los novios
- Fecha e itinerario
- Direcciones / GPS (links de Maps)
- Dress code
- Alias / CBU
- WhatsApp RSVP
- Links de playlist y álbum
- Rutas de imágenes y audio

## Imágenes

Colocá tus fotos en `public/images/`:

- `image1` → hero
- `image2` … `image6` → galería / carruseles
- `image7` → cierre

Podés usar `.jpg`, `.png` o `.webp`. Actualizá las rutas en `wedding.ts`.

## Música

Reemplazá `public/audio/song.wav` por tu canción (ideal `.mp3`) y actualizá `wedding.audio` en el config.

## Build

```bash
npm run build
npm run preview
```
