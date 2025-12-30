# 🚀 AI Resume Builder

A modern, AI-powered resume builder built with React, Vite, and Tailwind CSS. Create professional resumes with real-time preview and AI-assisted content generation.

![AI Resume Builder](https://img.shields.io/badge/React-18.3.1-blue)
![Vite](https://img.shields.io/badge/Vite-5.4.10-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-cyan)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 📝 **Real-time Preview** - See your resume update instantly as you type
- 🎨 **Professional Design** - Clean, modern resume template with elegant formatting
- ➕ **Dynamic Sections** - Add/remove multiple work experiences and education entries
- 🏷️ **Skills Management** - Easy skill tags with add/remove functionality
- 📥 **Export Resume** - Download your resume as a text file
- 🎯 **User-Friendly Interface** - Intuitive two-panel layout (editor + preview)
- 📱 **Responsive Design** - Works seamlessly on desktop and tablet
- ⚡ **Fast & Lightweight** - Built with Vite for optimal performance

## 🎬 Demo

[Live Demo](https://your-username.github.io/ai-resume-builder/) *(Update with your deployed URL)*

## 📸 Screenshots

### Main Interface
*Two-panel layout with live preview*

### Resume Preview
*Professional formatted output ready for download*

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.3.1
- **Build Tool**: Vite 5.4.10
- **Styling**: Tailwind CSS 3.4.17
- **Icons**: Lucide React
- **Language**: JavaScript (ES6+)

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/ai-resume-builder.git
   cd ai-resume-builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🚀 Usage

### Building Your Resume

1. **Personal Information**
   - Fill in your name, email, phone, and location
   - Add a professional summary

2. **Experience**
   - Click "Add" to create new work experience entries
   - Fill in job title, company, dates, and description
   - Use the "Remove" button to delete entries

3. **Education**
   - Add your educational background
   - Include degree, school, and graduation date

4. **Skills**
   - Type a skill and press Enter to add it
   - Click the "×" on any skill tag to remove it

5. **Download**
   - Click the "Download" button to save your resume as a text file

## 📁 Project Structure

```
ai-resume-builder/
├── public/              # Static assets
├── src/
│   ├── App.jsx         # Main application component
│   ├── index.css       # Global styles (Tailwind imports)
│   └── main.jsx        # React entry point
├── .gitignore          # Git ignore rules
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── tailwind.config.js  # Tailwind configuration
├── vite.config.js      # Vite configuration
└── README.md           # Project documentation
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to GitHub Pages *(if configured)*

## 🌐 Deployment

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add these scripts:
   ```json
   "homepage": "https://YOUR-USERNAME.github.io/ai-resume-builder",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/ai-resume-builder/'
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

### Deploy to Netlify

1. Build your app: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Your app is live!

### Deploy to Vercel

1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 🎨 Customization

### Change Colors

Edit `src/App.jsx` and modify the Tailwind classes:

```jsx
// Background gradient
className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100"

// Button colors
className="bg-indigo-600 hover:bg-indigo-700"
```

### Add New Sections

To add a new section (e.g., Projects, Certifications):

1. Add the state in `App.jsx`:
   ```javascript
   const [resume, setResume] = useState({
     // ... existing fields
     projects: []
   });
   ```

2. Create add/update/delete functions
3. Add the UI in the editor panel
4. Add the preview section

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 🐛 Known Issues

- Download only supports plain text format (PDF export coming soon)
- Mobile responsiveness needs improvement for smaller screens
- No data persistence (resumes are lost on page refresh)

## 🗺️ Roadmap

- [ ] Add PDF export functionality
- [ ] Implement multiple resume templates
- [ ] Add save/load resume feature (localStorage)
- [ ] AI-powered content suggestions
- [ ] User authentication
- [ ] Database integration for saving resumes
- [ ] Email resume functionality
- [ ] Print optimization
- [ ] Dark mode support
- [ ] Multi-language support

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@aarya765](https://github.com/aarya765)
- Email: your.aaryahajgudee@gmail.com

## 🙏 Acknowledgments

- Icons by [Lucide Icons](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Contact me via email
- Check the [documentation](https://github.com/aarya765/ai-resume-builder/wiki)

---

⭐ **Star this repo if you find it helpful!**

Made with ❤️ by Aarya