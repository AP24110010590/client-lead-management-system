const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({

  trackingId: {
    type: String,
    required: true,
    unique: true,
  },

  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  phone: {
    type: String,
    default: '',
  },

  company: {
    type: String,
    default: '',
  },

  /* FIXED */
  source: {
    type: String,
    default: 'website',
  },

  status: {
    type: String,

    enum: [
      'new',
      'contacted',
      'converted',
    ],

    default: 'new',
  },

  notes: {
    type: String,
    default: '',
  },

  followUpDate: {
    type: Date,
  },

}, {
  timestamps: true,
});

module.exports =
  mongoose.model(
    'Lead',
    leadSchema
  );