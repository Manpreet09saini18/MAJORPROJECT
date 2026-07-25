if(process.env.NODE_ENV !== "production") {
    
       require('dotenv').config()

}


const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const MongoStore = require('connect-mongo').default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");

const User = require("./models/user.js");

// Routers
const listingsRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");



const dbUrl = process.env.ATLASDB_URL;

//DATABASE


async function main() {
    await mongoose.connect(dbUrl, {
        serverSelectionTimeoutMS: 30000,
        family: 4,
    });
}
main()
    .then(() => {
        console.log("Connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

//MIDDLEWARE

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

const store  = MongoStore.create({
        
        mongoUrl: dbUrl,
        crypto: {
            secret: process.env.SECRET,
        },
        touchAfter: 24*3600,
});

store.on("error",()=> {
    console.log("ERROR in MONGO session store",err);
})


const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
};


app.use(session(sessionOptions));
app.use(flash());

// PASSPORT

app.use(passport.initialize());
app.use(passport.session());
app.use((req, res, next) => {
    console.log("--------------------");
    console.log("Session:", req.session);
    console.log("User:", req.user);
    console.log("Authenticated:", req.isAuthenticated());
    console.log("--------------------");
    next();
});

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// FLASH 

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});


// DEMO USER

app.get("/demouser", async (req, res) => {
    try {
        let fakeUser = new User({
            email: "student@gmail.com",
            username: "delta-student",
        });

        let registeredUser = await User.register(
            fakeUser,
            "helloworld"
        );

        res.send(registeredUser);
    } catch (err) {
        res.send(err);
    }
});

// ROUTES

app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/", userRouter);

// 404 

app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

// ERROR HANDLER 

app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something Went Wrong!" } = err;

    res.status(statusCode).render("error.ejs", {
        err,
    });
});


//SERVER 

app.listen(8080, () => {
    console.log("Server is listening on port 8080");
});
