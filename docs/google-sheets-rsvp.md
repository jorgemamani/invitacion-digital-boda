# Conectar RSVP → Google Sheets

## Por qué no usar un link público de edición
Un link “cualquiera con el enlace puede editar” deja la hoja vulnerable (borran o alteran datos).  
La forma correcta: **Apps Script** como endpoint. La hoja queda privada; solo el script escribe filas.

## Paso a paso

### 1. Crear la hoja
1. Creá un Google Sheet nuevo, ej. `Eli & Dany — Confirmaciones`.
2. En la primera fila (encabezados), pegá exactamente:

```
Fecha|Invitación|Nombre|Apellido|Asiste|Dieta|Trago|Cancion|WhatsApp|Mensaje|Cupo URL|Personas enviadas
```

(Separados en columnas A–L, una por celda.)

### 2. Crear el script
1. En la hoja: **Extensiones → Apps Script**.
2. Borrá el código por defecto y pegá el contenido de `google-apps-script/Code.gs` de este repo.
3. Guardá (Ctrl/Cmd + S).

### 3. Publicar como Web App
1. **Implementar → Nueva implementación**.
2. Tipo: **Aplicación web**.
3. Descripción: `RSVP boda`.
4. Ejecutar como: **Yo** (tu cuenta).
5. Quién tiene acceso: **Cualquier persona**.
6. **Implementar** → autorizá permisos.
7. Copiá la **URL de la aplicación web** (termina en `/exec`).

### 4. Pegar la URL en la invitación
En `src/config/wedding.ts`:

```ts
rsvp: {
  sheetsUrl: 'PEGÁ_AQUÍ_LA_URL_/exec',
  ...
}
```

### 5. Filtrar confirmados / no confirmados
En la hoja:
1. Seleccioná la fila de encabezados.
2. **Datos → Crear un filtro**.
3. En la columna **Asiste** filtrá por `Sí` o `No`.

También podés crear vistas:
- **Datos → Vistas de filtro → Crear vista de filtro**
  - Vista “Confirmados” → Asiste = Sí  
  - Vista “No asisten” → Asiste = No  
  - Vista “Todos” → sin filtro

## Probar
1. Abrí la invitación en local o GitHub Pages.
2. Completá el formulario y enviá.
3. Debería aparecer una fila nueva por cada invitado en la hoja.
