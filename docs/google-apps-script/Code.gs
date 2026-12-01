/**
 * Pegá este archivo en Extensiones → Apps Script de tu Google Sheet.
 * Luego publicá como Aplicación web (acceso: Cualquier persona).
 */

var SHEET_NAME = 'Respuestas' // nombre de la pestaña; si no existe, usa la primera

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents)
    var ss = SpreadsheetApp.getActiveSpreadsheet()
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0]

    // Encabezados si la hoja está vacía
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Fecha',
        'Invitación',
        'Nombre',
        'Apellido',
        'Asiste',
        'Dieta',
        'Trago',
        'Cancion',
        'WhatsApp',
        'Mensaje',
        'Cupo URL',
        'Personas enviadas',
      ])
    }

    var guests = data.guests || []
    var now = new Date()

    guests.forEach(function (g) {
      sheet.appendRow([
        now,
        data.invitation || '',
        g.nombre || '',
        g.apellido || '',
        g.asiste === 'si' ? 'Sí' : g.asiste === 'no' ? 'No' : '',
        g.dieta || '',
        g.trago || '',
        g.cancion || '',
        g.wpp || '',
        g.mensaje || '',
        data.maxPersonas || '',
        data.count || '',
      ])
    })

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, saved: guests.length }),
    ).setMimeType(ContentService.MimeType.JSON)
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) }),
    ).setMimeType(ContentService.MimeType.JSON)
  }
}

/** Permite probar el endpoint abierto en el navegador */
function doGet() {
  return ContentService.createTextOutput(
    'RSVP endpoint activo. Usá POST desde la invitación.',
  )
}
