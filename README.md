# Nivaas

Nivaas is a full-stack Airbnb-style property listing and booking web application, where users can browse, create, and review property listings.

**Live site:** https://nivaas-qhvh.onrender.com

## Features

- User authentication (sign up, log in, log out) using Passport.js
- Create, view, edit, and delete property listings
- Image upload and storage via Cloudinary
- Location-based listing display using Mapbox
- Add and delete reviews with star ratings on listings
- Category-based listing filters (Trending, Rooms, Mountain, Lake, Beach, Forest, City, Snow, Experiences)
- Persistent login sessions stored in MongoDB
- Flash messages for user feedback
- Form validation using Joi
- Fully responsive design

## Tech Stack

**Frontend**
- EJS (Embedded JavaScript templates) with `ejs-mate` for layouts
- CSS3

**Backend**
- Node.js
- Express.js
- MongoDB (Atlas) with Mongoose ODM

**Authentication & Sessions**
- Passport.js (Local Strategy)
- express-session with connect-mongo (MongoDB session store)

**Other Tools & Services**
- Cloudinary — image storage and hosting
- Mapbox — maps and geolocation
- Joi — server-side data validation
- Multer — file upload handling

**Deployment**
- Hosted on [Render](https://render.com)
- Database hosted on [MongoDB Atlas](https://www.mongodb.com/atlas)

## Getting Started (Local Setup)

1. Clone the repository
   ```bash
   git clone https://github.com/Manpreet09saini18/MAJORPROJECT.git
   cd MAJORPROJECT
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```
   ATLASDB_URL=your_mongodb_atlas_connection_string
   SECRET=your_session_secret
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   MAP_TOKEN=your_mapbox_access_token
   ```

4. Start the server
   ```bash
   nodemon app.js
   ```

5. Visit `http://localhost:8080` in your browser.

## Project Structure

```
MAJORPROJECT/
├── controllers/     # Route logic
├── init/            # Database seeding scripts
├── models/          # Mongoose schemas (Listing, Review, User)
├── public/
│   ├── css/         # Stylesheets
│   └── js/          # Client-side scripts
├── routes/          # Express route definitions
├── utils/           # Helper utilities (error handling, async wrapper)
├── views/           # EJS templates
├── app.js           # Application entry point
├── middleware.js     # Custom middleware
├── schema.js        # Joi validation schemas
└── cloudConfig.js   # Cloudinary configuration
```

## License

This project is for educational purposes.