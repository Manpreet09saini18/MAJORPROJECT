const express = require("express");
const router = express.Router();

const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync.js");
const { savedRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/user.js");

// SIGNUP 

router
  .route("/signup")
  .get(userController.renderSignupForm)
  .post(
    wrapAsync(userController.signup)
  );

// LOGIN 

router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    savedRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login
  );

// LOGOUT 

router
  .route("/logout")
  .get(userController.logout);

module.exports = router;