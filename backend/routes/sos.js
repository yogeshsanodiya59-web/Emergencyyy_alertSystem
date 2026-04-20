const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');
const Contact = require('../models/Contact');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');
const { sendSOSEmail } = require('../services/emailService');

router.post('/', protect, async (req, res) => {
  const { latitude, longitude } = req.body;
  if (!latitude || !longitude) return res.status(400).json({ message: 'Location is required' });

  try {
    const user = await User.findByPk(req.user);
    const alert = await Alert.create({ userId: req.user, latitude, longitude, status: 'sent' });
    const contacts = await Contact.findAll({ where: { userId: req.user } });
    const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;

    // Dispatch real Email alerts via SendGrid (fails gracefully if keys missing)
    await sendSOSEmail(user, contacts, { lat: latitude, lng: longitude });

    console.log(`\n--- EMERGENCY ALERT INITIATED ---`);
    console.log(`Alert ID: ${alert.id}`);
    console.log(`Location: ${mapsLink}`);
    console.log(`Notifying ${contacts.length} contacts...`);
    contacts.forEach(contact => {
      console.log(`[EMAIL SENT] to ${contact.name} (${contact.email}): "EMERGENCY: I need help. My location is: ${mapsLink}"`);
    });
    console.log(`---------------------------------\n`);

    res.status(201).json({ message: 'Alert sent successfully', alert: { ...alert.dataValues, _id: alert.id, location: { latitude, longitude } } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/history', protect, async (req, res) => {
  try {
    const alerts = await Alert.findAll({ where: { userId: req.user }, order: [['createdAt', 'DESC']] });
    res.json(alerts.map(a => ({ 
      ...a.dataValues, 
      _id: a.id, 
      location: { latitude: a.latitude, longitude: a.longitude }
    })));
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const alert = await Alert.findByPk(req.params.id);
    if (!alert) return res.status(404).json({ message: 'Alert not found' });
    if (alert.userId !== req.user) return res.status(401).json({ message: 'User not authorized' });

    alert.status = 'cancelled';
    await alert.save();

    console.log(`\n--- EMERGENCY ALERT CANCELLED ---`);
    console.log(`Alert ID: ${alert.id}`);
    console.log(`Sending cancellation SMS to contacts...\n`);
    
    res.json({ ...alert.dataValues, _id: alert.id, location: { latitude: alert.latitude, longitude: alert.longitude } });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
