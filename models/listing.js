
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },

    description: String,

    image: {
        type: {
            url: String,
            filename: String,
        },
        default: () => ({
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1500534623283-312aade485b7"
        })
    },

    price: Number,

    location: String,

    country: String,

    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        },
    ],

    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    geometry:{
        type:{
            type:String,
            enum:['Point'],
            required:true,
        },
        coordinates:{
            type:[Number],
            required:true,
        },
        
    },
    category: {
    type: String,
    enum: [
        "trending",
        "rooms",
        "iconic-cities",
        "mountains",
        "castles",
        "swimming-pools",
        "camping",
        "farms",
        "arctic"
    ],
},
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({
            _id: { $in: listing.reviews }
        });
    }
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
