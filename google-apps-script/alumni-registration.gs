const SPREADSHEET_ID = '1N67NMMdJ2Q7fd50pR6YBpFc4M68qe32Th-lBRHH1B2k'
const SHEET_NAME = 'Alumni Registrations'

const HEADERS = [
  'Timestamp',
  'Full Name',
  'Year of Completion',
  'Programme',
  'Profession',
  'Location',
  'Phone',
  'Email',
  'Mentor',
  'Support',
  'Message'
]

function doPost(e) {
  try {
    const params = e.parameter || {}
    const sheet = getRegistrationSheet()

    ensureHeaders(sheet)

    sheet.appendRow([
      new Date(),
      params.fullName || '',
      params.yearCompletion || '',
      params.programme || '',
      params.profession || '',
      params.location || '',
      params.phone || '',
      params.email || '',
      params.mentor || '',
      params.support || '',
      params.message || ''
    ])

    return jsonResponse({
      ok: true,
      message: 'Registration saved'
    })
  } catch (error) {
    return jsonResponse({
      ok: false,
      message: error.message
    })
  }
}

function doGet() {
  return jsonResponse({
    ok: true,
    message: 'Alumni registration endpoint is live'
  })
}

function getRegistrationSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID)
  let sheet = spreadsheet.getSheetByName(SHEET_NAME)

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME)
  }

  return sheet
}

function ensureHeaders(sheet) {
  const currentHeaders = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0]
  const headersMissing = HEADERS.some((header, index) => currentHeaders[index] !== header)

  if (headersMissing) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
  }
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON)
}
