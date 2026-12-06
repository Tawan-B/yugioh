const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  duelistCode: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  avatarUrl: {
  type: String,
  default: "https://ms.yugipedia.com//thumb/a/ae/YamiBakura-DULI.png/154px-YamiBakura-DULI.png"
  },
  balance: {
    type: Number,
    required: true,
    default: 3000
  },

  cards: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Card'
  }]
}, { timestamps: true });

userSchema.pre('save', async function () {

  if (!this.isModified('password')) {
    return;
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (error) {
    throw error;
  }
});

module.exports = mongoose.model('User', userSchema);