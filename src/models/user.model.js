const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "username must be unique"],
    required: [true, "username is required for creating new account"],
  },
  email: {
    type: String,
    unique: [true, "email must be unique"],
    required: [true, "email is required for creating new account"],
  },
  password: {
    type: String,
  },
  bio: {
    type: String,
    default: "",
  },
  profileImage: {
    type: String,
    default: "",
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
