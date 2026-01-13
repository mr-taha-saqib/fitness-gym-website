# GymLife - Fitness & Gym Website

A modern, responsive fitness and gym website template with a full-featured backend API.

![GymLife](img/logo.png)

## Features

### Frontend
- Fully responsive design (mobile, tablet, desktop)
- Modern and clean UI with Bootstrap 4
- 12 HTML pages including:
  - Home page with hero slider
  - About Us
  - Classes & Class Details
  - Class Timetable
  - Services
  - Team page with trainer profiles
  - BMI Calculator
  - Photo Gallery
  - Blog & Blog Details
  - Contact page with form
  - 404 Error page
- Interactive elements:
  - Image galleries with lightbox
  - Owl Carousel sliders
  - Progress bars
  - Contact forms
  - BMI calculator

### Backend
- Node.js + Express REST API
- SQLite database (no external database required)
- Contact form submissions
- BMI calculations with health recommendations
- User registration system
- Secure password hashing

## Quick Start

### Frontend Only

Simply open `index.html` in your browser to view the website.

### With Backend (Full Features)

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open the website:**
   Open `index.html` in your browser. Forms will connect to the API at `http://localhost:3000`.

## Project Structure

```
gymlife/
├── index.html              # Home page
├── about-us.html           # About page
├── services.html           # Services page
├── team.html               # Team/Trainers page
├── class-details.html      # Class details page
├── class-timetable.html    # Weekly schedule
├── bmi-calculator.html     # BMI calculator
├── gallery.html            # Photo gallery
├── blog.html               # Blog listing
├── blog-details.html       # Blog post
├── contact.html            # Contact form
├── 404.html                # Error page
├── css/                    # Stylesheets
├── js/                     # JavaScript files
├── img/                    # Images
├── fonts/                  # Icon fonts
└── backend/                # Node.js API
    ├── server.js           # Express server
    ├── database.js         # SQLite setup
    ├── models/             # Data models
    └── routes/             # API routes
```

## Technologies Used

### Frontend
- HTML5 & CSS3
- Bootstrap 4
- jQuery
- Font Awesome
- Flaticon
- Owl Carousel
- Magnific Popup
- Masonry Grid
- Barfiller

### Backend
- Node.js
- Express.js
- SQLite (sql.js)
- bcryptjs
- validator

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/contact | Submit contact form |
| GET | /api/contact | Get all contacts |
| POST | /api/bmi/calculate | Calculate BMI |
| GET | /api/bmi | Get BMI records |
| POST | /api/registration | Register user |
| POST | /api/registration/login | User login |

See [backend/README.md](backend/README.md) for full API documentation.

## Screenshots

### Home Page
The home page features a hero slider, featured classes, trainer highlights, and testimonials.

### BMI Calculator
Interactive BMI calculator with instant results and health recommendations.

### Class Timetable
Weekly schedule showing all fitness classes organized by day and time.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## License

This project is open source and available for personal and commercial use.

## Author

Developed by **Taha**

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

---

For questions or support, please use the contact form on the website or open an issue on GitHub.
