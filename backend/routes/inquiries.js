const express = require('express');
const Inquiry = require('../models/Inquiry');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const inquiry = await Inquiry.create(req.body);
    await inquiry.populate(['property', 'from', 'to']);
    
    res.status(201).json({
      success: true,
      data: inquiry
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/user/:userId', async (req, res) => {
  try {
    const inquiries = await Inquiry.find({
      $or: [{ from: req.params.userId }, { to: req.params.userId }]
    })
      .populate(['property', 'from', 'to'])
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: inquiries.length,
      data: inquiries
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/:id/reply', async (req, res) => {
  try {
    const { message, from } = req.body;

    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      {
        status: 'replied',
        $push: { responses: { from, message, createdAt: new Date() } }
      },
      { new: true }
    ).populate(['property', 'from', 'to']);

    res.json({
      success: true,
      data: inquiry
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
