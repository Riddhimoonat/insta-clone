const mongoose = require("mongoose");

const blacklistedTokens = new mongoose.Schema({
  token: {
    type: String,
    required: true,
  },

  expiresAt: {
    type: Date,
    required: true,
  },
});
