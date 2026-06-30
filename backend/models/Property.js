const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    agent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    type: {
      type: String,
      enum: ['apartment', 'house', 'villa', 'commercial', 'land', 'office'],
      required: true
    },
    listingType: {
      type: String,
      enum: ['buy', 'rent', 'sell'],
      required: true
    },
    address: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    pincode: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    },
    price: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'INR'
    },
    bedrooms: Number,
    bathrooms: Number,
    area: {
      value: Number,
      unit: {
        type: String,
        enum: ['sqft', 'sqm'],
        default: 'sqft'
      }
    },
    amenities: [String],
    images: [{
      url: String,
      alt: String
    }],
    thumbnail: String,
    status: {
      type: String,
      enum: ['available', 'sold', 'rented', 'inactive'],
      default: 'available'
    },
    views: {
      type: Number,
      default: 0
    },
    rating: {
      type: Number,
      min: 0,
      max: 5
    },
    reviews: [{
      user: mongoose.Schema.Types.ObjectId,
      rating: Number,
      comment: String,
      createdAt: Date
    }],
    isFeatured: {
      type: Boolean,
      default: false
    },
    featured_until: Date,
    videoUrl: String,
    virtualTourUrl: String
  },
  { timestamps: true }
);

propertySchema.index({ city: 1, type: 1, listingType: 1 });
propertySchema.index({ coordinates: '2dsphere' });

module.exports = mongoose.model('Property', propertySchema);
