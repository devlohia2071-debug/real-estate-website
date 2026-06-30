const express = require('express');
const Property = require('../models/Property');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { city, type, listingType, minPrice, maxPrice, bedrooms, page = 1, limit = 12 } = req.query;

    let filter = {};
    if (city) filter.city = city;
    if (type) filter.type = type;
    if (listingType) filter.listingType = listingType;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseInt(minPrice);
      if (maxPrice) filter.price.$lte = parseInt(maxPrice);
    }
    if (bedrooms) filter.bedrooms = parseInt(bedrooms);

    const skip = (page - 1) * limit;

    const properties = await Property.find(filter)
      .populate('owner', 'name email phone')
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await Property.countDocuments(filter);

    res.json({
      success: true,
      count: properties.length,
      total,
      pages: Math.ceil(total / limit),
      data: properties
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('owner', 'name email phone avatar');

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json({
      success: true,
      data: property
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const property = await Property.create(req.body);
    res.status(201).json({
      success: true,
      data: property
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/search/nearby', async (req, res) => {
  try {
    const { latitude, longitude, distance = 5000 } = req.query;

    const properties = await Property.find({
      coordinates: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)]
          },
          $maxDistance: parseInt(distance)
        }
      }
    });

    res.json({
      success: true,
      count: properties.length,
      data: properties
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
