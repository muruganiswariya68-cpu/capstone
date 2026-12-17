const mongoose = require('mongoose');

const CATEGORIES = ["Women's Rights", 'Government Schemes', 'Helplines', 'Support Organizations'];

const isValidUrl = (value) => {
  if (!value) return true; // optional field
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: { values: CATEGORIES, message: 'Category must be one of: ' + CATEGORIES.join(', ') },
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    minlength: [20, 'Description must be at least 20 characters'],
  },
  // optional: expected for Helplines and Support Organizations
  contactNumber: {
    type: String,
    trim: true,
    validate: {
      validator: (v) => !v || /^[0-9+\-()\s]{3,20}$/.test(v),
      message: 'Contact number can only contain digits, spaces, + - ( )',
    },
  },
  // optional, but must be a valid http/https URL when given
  websiteLink: {
    type: String,
    trim: true,
    validate: { validator: isValidUrl, message: 'Website link must be a valid URL (https://...)' },
  },
  dateAdded: { type: Date, default: Date.now },
});

const Resource = mongoose.model('Resource', resourceSchema);
Resource.CATEGORIES = CATEGORIES;

module.exports = Resource;
