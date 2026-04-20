const twilio = require('twilio');

async function sendSOSAlert(user, contacts, location) {
  if (!process.env.TWILIO_SID || process.env.TWILIO_SID === 'your_account_sid') {
    console.log('[SMS SERVICE] Twilio credentials not configured. Skipping real SMS dispatch.');
    return;
  }

  const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
  
  const message = `
🚨 EMERGENCY ALERT

${user ? user.name : 'A user'} needs immediate help.

📍 Location:
https://maps.google.com/?q=${location.lat},${location.lng}

Please reach out or take action immediately.
`;

  for (const contact of contacts) {
    try {
      await client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE,
        to: contact.phone,
      });
      console.log(`[SMS SERVICE] Successfully sent real SMS to ${contact.name} (${contact.phone})`);
    } catch (error) {
      console.error(`[SMS SERVICE] SMS failed for ${contact.phone}:`, error.message);
    }
  }
}

module.exports = { sendSOSAlert };
