const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true, 
    enum: ['Monster', 'Spell', 'Trap']
  },
  description: {
    type: String,
    
  },
  atk: {
    type: Number,
    
  },
  def: {
    type: Number,
    
  },
  imageUrl: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    default: 10 
  }
}, { timestamps: true });

module.exports = mongoose.model('Card', cardSchema);