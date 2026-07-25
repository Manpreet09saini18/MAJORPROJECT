const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const Review = require("./review");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },

    description: String,

    image: {
        filename: {
            type: String,
            default: "listingimage",
        },
        url: {
            type: String,
            default:
                "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
        },
    },

    price: Number,

    location: String,

    country: String,

    category: {
        type: String,
        enum: [
            "Trending",
            "Rooms",
            "Mountain",
            "Lake",
            "Beach",
            "Forest",
            "City",
            "Snow",
            "Experiences",
            "Services"
        ],
        default: "Trending",
    },

    geometry: {
        type: {
            type: String,
            enum: ["Point"],
            required: true,
        },
        coordinates: {
            type: [Number],
            required: true,
        },
    },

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
});

// Delete all reviews when a listing is deleted
listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing && listing.reviews.length > 0) {
        await Review.deleteMany({
            _id: {
                $in: listing.reviews,
            },
        });
    }
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;