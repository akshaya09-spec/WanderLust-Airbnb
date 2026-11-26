
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;
const userSchema = new Schema({
    email: {
        type: String,
        required: true
    }
});

// Adds username, password hashing, and salting functionality
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);


