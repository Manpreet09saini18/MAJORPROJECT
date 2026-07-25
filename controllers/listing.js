const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const mapToken = process.env.MAP_TOKEN;

const geocodingClient = mbxGeocoding({
    accessToken: mapToken,
});

module.exports.index = async (req, res) => {

    let filter = {};

    if (req.query.category) {
        filter.category = req.query.category;
    }

    const allListings = await Listing.find(filter);

    res.render("listings/index", {
        allListings,
        request: req
    });
};


// NEW FORM
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new");
};

// CREATE
module.exports.createListing = async (req, res) => {

   const response = await geocodingClient
   .forwardGeocode({
       query: `${req.body.listing.location}, ${req.body.listing.country}`,
       limit: 1,
        autocomplete: false,
       types: ["place", "region", "country"],
    })
    .send();

    if (!response.body.features.length) {
         req.flash("error", "Location not found!");
          return res.redirect("/listings/new");
    }

    const newListing = new Listing(req.body.listing);

   newListing.owner = req.user._id;
     newListing.geometry = response.body.features[0].geometry;

    console.log("Saved Geometry:", newListing.geometry);

   
    if (req.file) {
        newListing.image = {
            url: req.file.path,
            filename: req.file.filename,
        };
    }

    await newListing.save();

    req.flash("success", "New Listing Created Successfully!");

    res.redirect(`/listings/${newListing._id}`);
};

// SHOW
module.exports.showListing = async (req, res) => {

    const { id } = req.params;

    const listing = await Listing.findById(id)
        .populate("owner")
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            },
        });

    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    res.render("listings/show", { listing });
};

// EDIT FORM
module.exports.renderEditForm = async (req, res) => {

    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing does not exist!");
        return res.redirect("/listings");
    }

    let originalImageURL = listing.image.url;
    originalImageURL = originalImageURL.replace(
        "/upload",
        "/upload/h_300"
    );

    res.render("listings/edit", {
        listing,
        originalImageURL,
    });
};

// UPDATE
module.exports.updateListing = async (req, res) => {

    const { id } = req.params;

    let listing = await Listing.findById(id);

    Object.assign(listing, req.body.listing);

    const response = await geocodingClient
        .forwardGeocode({
            query: `${listing.location}, ${listing.country}`,
            limit: 1,
        })
        .send();

    listing.geometry = response.body.features[0].geometry;

    if (req.file) {
        listing.image = {
            url: req.file.path,
            filename: req.file.filename,
        };
    }

    await listing.save();

    req.flash("success", "Listing Updated Successfully!");

    res.redirect(`/listings/${listing._id}`);
};

// DELETE
module.exports.destroyListing = async (req, res) => {

    const { id } = req.params;

    await Listing.findByIdAndDelete(id);

    req.flash("success", "Listing Deleted Successfully!");

    res.redirect("/listings");
};
