# VisualizeIT - Interactive Engineering Simulations

A responsive web application designed for engineering students, featuring interactive simulations, quizzes, and educational content similar to PhET.

## Features

- 🎯 **Interactive Learning**: Hands-on simulations that make complex engineering concepts easy to understand
- 📚 **Syllabus Aligned**: Content designed specifically for engineering curriculum requirements
- 📱 **Mobile Friendly**: Responsive design that works on desktop, tablet, and mobile devices
- 🔐 **Authentication**: Google OAuth integration for user accounts and guest mode
- 💾 **Progress Tracking**: Save simulations and track quiz results
- 🎮 **Quiz System**: Interactive multiple-choice quizzes with instant feedback

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Tailwind CSS
- **Authentication**: Google OAuth 2.0
- **Storage**: Browser localStorage
- **Hosting**: Vercel (recommended)

## Setup Instructions

### 1. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" and create an OAuth 2.0 Client ID
5. Add your domain to authorized origins:
   - `http://localhost:3000` (for local development)
   - `https://your-domain.vercel.app` (for production)
6. Copy the Client ID

### 2. Configure Authentication

1. Open `js/auth.js`
2. Replace `YOUR_GOOGLE_CLIENT_ID` with your actual Google Client ID:
   ```javascript
   const GOOGLE_CLIENT_ID = 'your-actual-client-id-here';
   ```

### 3. Local Development

1. Clone or download this repository
2. Open `index.html` in a web browser
3. For better development experience, use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

### 4. Deployment to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts to deploy
4. Update your Google OAuth settings with the Vercel domain

## Project Structure

```
visualizeit/
├── index.html              # Landing page
├── subject.html            # Subject/topic listing page
├── simulation.html         # Simulation and quiz page
├── dashboard.html          # User dashboard
├── js/
│   ├── auth.js            # Google OAuth handling
│   ├── main.js            # Navigation and routing
│   └── quiz.js            # Quiz logic (if separate)
├── css/
│   └── style.css          # Custom styles
└── assets/                # Images, icons, etc.
```

## Usage

### For Students

1. **Guest Mode**: Click "Guest Mode" to explore without signing in
2. **Sign In**: Click "Sign in with Google" to save progress and access dashboard
3. **Browse Subjects**: Navigate through engineering subjects and topics
4. **Take Simulations**: Click on topics to access interactive simulations
5. **Take Quizzes**: Test your knowledge with multiple-choice quizzes
6. **Save Progress**: Logged-in users can save simulations and track quiz results

### For Educators

- Content is organized by engineering branches (Computer, IT, AIDS)
- Each branch is divided by year (1st, 2nd, 3rd, 4th)
- Years are further divided by semesters
- Subjects contain multiple topics with simulations and quizzes

## Customization

### Adding New Subjects

1. Edit `js/main.js`
2. Add new subject to the `subjects` object
3. Include topics, descriptions, and quiz questions

### Adding New Quiz Questions

1. Edit the `getQuizQuestions()` function in `js/main.js`
2. Add questions for specific subject-topic combinations

### Styling

- Main styles are in `css/style.css`
- Uses Tailwind CSS for utility classes
- Custom animations and hover effects included

## Future Enhancements

- Integration with PhET simulations
- Godot-based interactive simulations
- Manim-based mathematical visualizations
- Previous Year Questions (PYQ) visual mode
- Real-time collaboration features
- Advanced analytics and progress tracking

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For support or questions, please open an issue in the repository or contact the development team.

---

**VisualizeIT** - Simplifying Engineering through Visual Simulations and Interactive Quizzes
