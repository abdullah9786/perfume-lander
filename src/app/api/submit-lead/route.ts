import { NextResponse } from 'next/server'
import { google } from 'googleapis'

// Define the lead data interface
interface LeadData {
  name: string
  email: string
  phone: string
  company: string
  businessType: string
  quantity: string
  message: string
}

// Background function to save to Google Sheets (non-blocking)
async function saveToGoogleSheets(body: LeadData) {
  try {
    const credentials = process.env.GOOGLE_SERVICE_ACCOUNT_KEY
    const spreadsheetId = process.env.GOOGLE_SHEET_ID

    if (!credentials || !spreadsheetId) {
      console.log('Lead data (no sheets configured):', body)
      return
    }

    const serviceAccountKey = JSON.parse(credentials)

    const auth = new google.auth.GoogleAuth({
      credentials: serviceAccountKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    })

    const sheets = google.sheets({ version: 'v4', auth })

    const now = new Date()
    const timestamp = now.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata'
    })

    const values = [[
      timestamp,
      body.name,
      body.email,
      body.phone,
      body.company,
      body.businessType,
      body.quantity || 'Not specified',
      body.message || 'No message',
    ]]

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Sheet1!A:H',
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values,
      },
    })

    console.log('Lead saved to Google Sheets:', body.email)
  } catch (error) {
    console.error('Background save error:', error)
  }
}

export async function POST(request: Request) {
  try {
    const body: LeadData = await request.json()

    // Fire and forget - save to Google Sheets in background
    // Don't await - return immediately for fast user experience
    saveToGoogleSheets(body)

    // Return success immediately - user doesn't wait for Google Sheets
    return NextResponse.json({
      success: true,
      message: 'Thank you! Your inquiry has been submitted successfully.',
    })

  } catch (error) {
    console.error('Error processing lead:', error)
    
    return NextResponse.json(
      { error: 'Failed to submit. Please try again.' },
      { status: 500 }
    )
  }
}

// Handle OPTIONS request for CORS
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 })
}
