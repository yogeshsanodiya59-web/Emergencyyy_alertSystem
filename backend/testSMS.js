require('dotenv').config();
const twilio = require('twilio');

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

async function testSMS() {
  console.log('Testing Twilio SMS...');
  console.log('SID:', process.env.TWILIO_SID);
  console.log('From:', process.env.TWILIO_PHONE);
  console.log('To: +917049792735');

  try {
    const message = await client.messages.create({
      body: '🚨 TEST: Your SafeGuard SOS app Twilio integration is working correctly!',
      from: process.env.TWILIO_PHONE,
      to: '+917049792735'
    });
    console.log('\n✅ SMS sent successfully!');
    console.log('Message SID:', message.sid);
    console.log('Status:', message.status);
    console.log('\nCheck https://console.twilio.com/us1/monitor/logs/sms for delivery status.');
  } catch (error) {
    console.error('\n❌ SMS failed!');
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
    console.error('More info:', error.moreInfo);
  }
}

testSMS();
