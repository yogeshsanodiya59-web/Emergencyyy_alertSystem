const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, async (req, res) => {
  try {
    const contacts = await Contact.findAll({ where: { userId: req.user } });
    res.json(contacts.map(c => ({ ...c.dataValues, _id: c.id })));
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', protect, async (req, res) => {
  const { name, phone, email, relation } = req.body;
  if (!name || !phone || !email) return res.status(400).json({ message: 'Please provide name, phone, and email' });
  try {
    const contact = await Contact.create({ userId: req.user, name, phone, email, relation });
    res.status(201).json({ ...contact.dataValues, _id: contact.id });
  } catch (error) {
    console.error('Error creating contact:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.put('/:id', protect, async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    if (contact.userId !== req.user) return res.status(401).json({ message: 'User not authorized' });
    
    await contact.update(req.body);
    res.json({ ...contact.dataValues, _id: contact.id });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    if (contact.userId !== req.user) return res.status(401).json({ message: 'User not authorized' });
    
    await contact.destroy();
    res.json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
