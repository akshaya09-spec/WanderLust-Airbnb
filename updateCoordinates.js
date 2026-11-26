
require("dotenv").config();

const mongoose = require("mongoose");
const Listing = require("./models/listing");
const mbxGeoCoding = require("@mapbox/mapbox-sdk/services/geocoding");

const geocodingClient = mbxGeoCoding({
    accessToken: process.env.MAP_TOKEN
});

async function updateCoordinates() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

    const listings = await Listing.find({
        $or: [
            { geometry: { $exists: false } },
            { geometry: null }
        ]
    });

    console.log("Listings to update:", listings.length);

    for (let listing of listings) {
        try {
            const response = await geocodingClient.forwardGeocode({
                query: `${listing.location}, ${listing.country}`,
                limit: 1
            }).send();

            if (response.body.features.length > 0) {
                listing.geometry = response.body.features[0].geometry;
                await listing.save();
                console.log("Updated:", listing.title);
            } else {
                console.log("Location not found:", listing.title);
            }
        } catch (err) {
            console.log("Error:", listing.title, err.message);
        }
    }

    await mongoose.connection.close();
    console.log("Coordinate update completed!");
}

updateCoordinates().catch(console.error);
