# ProjectMate

A fully functional frontend application that helps students and professionals find teammates for their projects. Built with vanilla HTML, CSS, and JavaScript with no backend dependencies.

## 🚀 Features

### Core Functionality
- **User Registration & Profiles**: Create detailed profiles with skills, domain expertise, and bio
- **Project Posting**: Post new projects with requirements and team size
- **Smart Matching**: Intelligent algorithm that matches users with projects based on skills
- **Search & Filter**: Advanced search and filtering by domain, skills, and keywords
- **Application System**: Apply to projects with one-click functionality
- **Responsive Design**: Fully responsive design that works on all devices

### Technical Features
- **LocalStorage**: All data stored locally in the browser
- **No Backend**: Pure frontend application with no server dependencies
- **Modern UI**: Clean, modern interface with smooth animations
- **Cross-browser Compatible**: Works on all modern browsers
- **Mobile-First**: Optimized for mobile and tablet devices

## 📁 Project Structure

```
ProjectMate/
├── index.html              # Landing page
├── register.html           # User registration page
├── dashboard.html          # Main dashboard
├── post-project.html       # Project posting page
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── main.js            # Main JavaScript file
├── assets/
│   └── README.md          # Assets directory info
└── README.md              # This file
```

## 🛠️ Setup & Installation

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or backend setup required

### Quick Start
1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. **Start using** ProjectMate immediately!

### Alternative Setup
If you want to serve the files locally:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 🎯 Usage Guide

### For New Users
1. **Register**: Click "Get Started" and fill out your profile
2. **Browse**: Explore existing projects and users on the dashboard
3. **Apply**: Click "Apply" on projects that match your skills
4. **Post**: Create your own project to find teammates

### For Project Creators
1. **Post a Project**: Use the "Post Project" page to create new projects
2. **Define Requirements**: Specify skills needed and team size
3. **Review Applications**: Check dashboard for project applications
4. **Build Your Team**: Connect with applicants

### Smart Matching System
- **Skill Matching**: Projects show match percentage based on your skills
- **Domain Filtering**: Filter by specific domains (Web Dev, AI, Mobile, etc.)
- **Search Functionality**: Search by name, skills, or keywords

## 🎨 Features in Detail

### Landing Page (`index.html`)
- Modern hero section with animated floating cards
- Feature highlights and how-it-works section
- Call-to-action buttons for registration and project posting
- Responsive navigation with mobile hamburger menu

### User Registration (`register.html`)
- Comprehensive profile creation form
- Domain selection dropdown
- Interactive skills selection with clickable tags
- Form validation and error handling
- Automatic redirect to dashboard after registration

### Dashboard (`dashboard.html`)
- **User Cards**: Display all registered users with skills and bio
- **Project Cards**: Show available projects with requirements
- **Search Bar**: Filter by name, skills, or domain
- **Domain Filters**: Quick filtering buttons for different domains
- **Smart Matching**: Shows match percentage for logged-in users
- **Apply System**: One-click application to projects

### Project Posting (`post-project.html`)
- Project creation form with all necessary fields
- Team size selection
- Required skills selection
- Form validation and success messages

### Smart Matching Algorithm
- Compares user skills with project requirements
- Calculates match percentage
- Sorts projects by best match
- Shows "You match X/Y skills" indicators

## 💾 Data Storage

All data is stored in the browser's LocalStorage:

- **Users**: `projectMate_users` - Array of user profiles
- **Projects**: `projectMate_projects` - Array of project listings
- **Current User**: `projectMate_currentUser` - Currently logged-in user

### Sample Data
The application includes dummy data for testing:
- 4 sample user profiles
- 3 sample projects
- Various domains and skills

## 🎨 Design Features

### Modern UI Elements
- **CSS Grid & Flexbox**: Modern layout techniques
- **CSS Variables**: Consistent theming system
- **Smooth Animations**: Hover effects and transitions
- **Responsive Design**: Mobile-first approach
- **Card-based Layout**: Clean, organized information display

### Color Scheme
- **Primary**: Indigo (#6366f1)
- **Secondary**: Amber (#f59e0b)
- **Accent**: Emerald (#10b981)
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Font**: Inter (system font fallback)
- **Hierarchy**: Clear heading structure
- **Readability**: Optimized line heights and spacing

## 🔧 Customization

### Adding New Domains
Edit the `DOMAINS` array in `js/main.js`:
```javascript
const DOMAINS = [
    'Web Development',
    'Mobile Development',
    'AI & Machine Learning',
    // Add your new domain here
];
```

### Adding New Skills
Edit the `SKILLS` array in `js/main.js`:
```javascript
const SKILLS = [
    'JavaScript', 'Python', 'Java',
    // Add your new skills here
];
```

### Styling Customization
Modify CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #f59e0b;
    /* Customize colors here */
}
```

## 🚀 Deployment

### GitHub Pages
1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://username.github.io/repository-name`

### Netlify
1. Drag and drop the project folder to Netlify
2. Your site will be deployed instantly
3. Get a custom domain if desired

### Vercel
1. Connect your GitHub repository to Vercel
2. Deploy automatically on every push
3. Get preview deployments for pull requests

## 🐛 Troubleshooting

### Common Issues

**Data not persisting**
- Check if LocalStorage is enabled in your browser
- Try clearing browser data and refreshing

**Styles not loading**
- Ensure `css/style.css` is in the correct location
- Check browser console for 404 errors

**JavaScript not working**
- Check browser console for errors
- Ensure `js/main.js` is in the correct location
- Verify all HTML files reference the correct script path

### Browser Compatibility
- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Font Awesome**: Icons used throughout the application
- **Google Fonts**: Inter font family
- **CSS Grid & Flexbox**: Modern layout techniques
- **LocalStorage API**: Client-side data persistence

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review browser console for error messages
3. Ensure all files are in the correct directory structure
4. Try clearing browser cache and refreshing

---

**ProjectMate** - Connecting talented individuals to build amazing projects together! 🚀 