const sgMail = require('@sendgrid/mail');

async function sendSOSEmail(user, contacts, location) {
  if (!process.env.SENDGRID_API_KEY || process.env.SENDGRID_API_KEY === 'your_sendgrid_key') {
    console.log('[EMAIL SERVICE] SendGrid API Key not configured. Skipping real email dispatch.');
    return;
  }

  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  
  const mapsLink = `https://www.google.com/maps?q=${location.lat},${location.lng}`;
  const subject = `🚨 EMERGENCY ALERT: ${user ? user.name : 'A user'} needs help!`;
  
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; padding: 20px; border: 2px solid #ff0000; border-radius: 10px;">
      <h1 style="color: #ff0000;">🚨 EMERGENCY ALERT: HELP NEEDED</h1>
      <p style="font-size: 18px; color: #d00000;"><strong>The user is in danger! Real-time location is attached below.</strong></p>
      <p><strong>${user ? user.name : 'A user'}</strong> (${user ? user.email : 'No email provided'}) needs immediate help.</p>
      <hr>
      <h3>📍 Real-time Location:</h3>
      <p><a href="${mapsLink}" style="background-color: #ff0000; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View on Google Maps</a></p>
      <p>Latitude: ${location.lat}<br>Longitude: ${location.lng}</p>
      <hr>
      <p style="color: #666; font-size: 12px;">This is an automated message from the Emergency SOS Application. Please take action immediately.</p>
    </div>
  `;

  for (const contact of contacts) {
    if (!contact.email) continue;

    const msg = {
      to: contact.email,
      from: process.env.SENDGRID_FROM_EMAIL !== 'your_verified_sender_email@example.com' ? process.env.SENDGRID_FROM_EMAIL : (user ? user.email : 'noreply@example.com'),
      replyTo: user ? user.email : undefined,
      subject: subject,
      text: `${user ? user.name : 'A user'} needs immediate help. Location: ${mapsLink}`,
      html: htmlContent,
    };

    try {
      await sgMail.send(msg);
      console.log(`[EMAIL SERVICE] Successfully sent SOS email to ${contact.name} (${contact.email})`);
    } catch (error) {
      console.error(`[EMAIL SERVICE] Email failed for ${contact.email}:`, error.message);
      if (error.response) {
        console.error(error.response.body);
      }
    }
  }
}

module.exports = { sendSOSEmail };
