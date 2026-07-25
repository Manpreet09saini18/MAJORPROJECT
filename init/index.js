const path = require("path");

// Load .env from project root
require("dotenv").config({
    path: path.join(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

console.log("MAP TOKEN LOADED:");
console.log(process.env.MAP_TOKEN);

const geocodingClient = mbxGeocoding({
    accessToken: process.env.MAP_TOKEN,
});

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});

    let listings = initData.data.map((obj) => ({
        ...obj,
        owner: "64a0e1f3c5b8f2d1e4a9b123", // Replace with a valid User _id
    }));

    for (let listing of listings) {
        try {
            const response = await geocodingClient
                .forwardGeocode({
                    query: `${listing.location}, ${listing.country}`,
                    limit: 1,
                })
                .send();

            if (response.body.features.length > 0) {
                listing.geometry = response.body.features[0].geometry;

                console.log(
                    `✔ ${listing.location} -> ${listing.geometry.coordinates}`
                );
            } else {
                console.log(` Location not found: ${listing.location}`);

                listing.geometry = {
                    type: "Point",
                    coordinates: [0, 0],
                };
            }
        } catch (err) {
            console.log(` Error for ${listing.location}`);
            console.log(err.message);

            listing.geometry = {
                type: "Point",
                coordinates: [0, 0],
            };
        }
    }

    await Listing.insertMany(listings);

    console.log(" Database initialized successfully");
};

main()
    .then(async () => {
        console.log("Connected to MongoDB");
        await initDB();
        await mongoose.connection.close();
    })
    .catch((err) => {
        console.log(err);
    });