# TaskBuddy 📝

A simple yet elegant **task management application** built with React and Vite. Manage your daily tasks efficiently with features like task creation, progress tracking, dark mode, and more!

---

## 🎯 Live Demo

**Check out the live application here:**
```
https://gokull-23.github.io/TaskBuddy
```

---

## ✨ Features

✅ **Add Tasks** - Create new tasks with priority and category  
✅ **Mark Complete/Undo** - Toggle task completion status  
✅ **Delete Tasks** - Remove completed or unwanted tasks  
✅ **Progress Tracker** - Visual progress bar showing task completion percentage  
✅ **Task Statistics** - See how many tasks are completed out of total  
✅ **Toast Notifications** - Get feedback when tasks are completed  
✅ **Dark Mode** - Switch between light and dark themes  
✅ **Local Storage** - Tasks persist even after page refresh  
✅ **Priority Levels** - Organize tasks by High, Medium, Low priority  
✅ **Categories** - Categorize tasks (General, Work, Personal)  
✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile  
✅ **Clear All** - Remove all tasks at once  

---

## 🛠️ Tech Stack

- **HTML5** - Semantic markup and page structure
- **CSS3** - Styling, gradients, responsive design, animations
- **JavaScript (ES6+)** - Logic, event handling, data management
- **React 18** - Component-based UI library
- **JSX** - React's syntax for writing components
- **React Hooks** - useState, useEffect for state management
- **Vite** - Fast build tool and dev server
- **LocalStorage API** - Browser storage for persistent data
- **GitHub Pages** - Free hosting and deployment

---

## 💻 Technologies Used in Detail

### **HTML5**
- Semantic HTML structure
- Form elements for task input
- Proper accessibility attributes
- Meta tags for responsiveness

### **CSS3**
- Flexbox and Grid layouts
- Gradient backgrounds
- Media queries for responsiveness
- CSS variables for theming
- Hover effects and transitions
- Dark mode styling

### **JavaScript (ES6+)**
- Arrow functions
- Destructuring
- Array methods (map, filter)
- Object spread operator
- Template literals
- Event listeners
- DOM manipulation
- Local storage API

### **React 18**
- Functional components
- JSX syntax
- React Hooks (useState, useEffect)
- Component composition
- Props drilling
- Event handling
- Conditional rendering
- List rendering

---

## 📝 What You Learned

By building TaskBuddy, you've mastered:

✅ **HTML** - Creating semantic web pages  
✅ **CSS** - Styling with modern techniques  
✅ **JavaScript** - Logic, events, and manipulation  
✅ **React** - Component-based architecture  
✅ **State Management** - Managing app data with hooks  
✅ **LocalStorage** - Persistent data in browser  
✅ **Git & GitHub** - Version control and collaboration  
✅ **Deployment** - Publishing your app online  

---

### **Prerequisites**
- Node.js (v14 or higher)
- npm or yarn
- Git

### **Clone the Repository**
```bash
git clone https://github.com/Gokull-23/TaskBuddy.git
cd TaskBuddy
```

### **Install Dependencies**
```bash
npm install
```

### **Start Development Server**
```bash
npm run dev
```

Open your browser and go to:
```
http://localhost:5173
```

---

## 🚀 How to Use

### **Adding a Task**
1. Type your task in the input field
2. Select **Priority** (High, Medium, Low)
3. Select **Category** (General, Work, Personal)
4. Click **"Add Task"** button

### **Completing a Task**
- Click the **"Complete"** button on any task
- The task will be marked as done (strikethrough)
- You'll see a success notification! ✨

### **Undoing a Task**
- Click the **"Undo"** button on a completed task
- The task returns to incomplete status

### **Deleting a Task**
- Click the **"Delete"** button to remove a task permanently

### **Toggling Dark Mode**
- Click the **"🌙 Dark"** or **"☀️ Light"** button (top-left corner)
- Your preference is saved automatically

### **Clearing All Tasks**
- Click **"Clear All Tasks"** button to remove all tasks at once
- (Only appears when you have tasks)

---

## 📁 Project Structure

```
TaskBuddy/
├── src/
│   ├── Components/
│   │   ├── Taskform.jsx              # Form to add tasks
│   │   ├── Tasklist.jsx              # Display all tasks
│   │   ├── ProgressTracker.jsx       # Progress bar component
│   │   ├── ToastNotification.jsx     # Toast notifications
│   │   └── DarkModeToggle.jsx        # Dark mode toggle
│   ├── App.jsx                       # Main app component
│   ├── Style.css                     # Main styling
│   ├── index.css                     # Global styles
│   └── main.jsx                      # Entry point
├── public/                           # Static files
├── index.html                        # HTML template
├── package.json                      # Dependencies
├── vite.config.js                    # Vite configuration
└── README.md                         # This file
```

---

## 🎨 Features in Detail

### **Task Management**
- Create tasks with title, priority, and category
- Mark tasks as complete or incomplete
- Delete individual tasks
- Clear all tasks at once

### **Progress Tracking**
- Beautiful gradient progress bar
- Shows completion percentage
- Displays "X out of Y tasks completed"

### **User Experience**
- Toast notifications for task completion
- Smooth transitions and hover effects
- Clean, intuitive interface
- Keyboard accessible

### **Data Persistence**
- All tasks saved to browser localStorage
- Data persists across browser sessions
- No server required

### **Theme Support**
- Light mode (default)
- Dark mode with full component styling
- Theme preference saved to localStorage

---

## 🔧 Available Scripts

### **Development**
```bash
npm run dev
```
Starts the development server with hot module replacement.

### **Build for Production**
```bash
npm run build
```
Creates optimized production build in `dist` folder.

### **Deploy to GitHub Pages**
```bash
npm run deploy
```
Builds and deploys to GitHub Pages automatically.

### **Preview Build**
```bash
npm run preview
```
Preview the production build locally.

---

## 🌐 Deployment

### **GitHub Pages (Current)**
Your app is deployed at:
```
https://gokull-23.github.io/TaskBuddy
```

### **To Update Live Site**
After making changes:
```bash
git add .
git commit -m "Your commit message"
git push origin main
npm run deploy
```

### **Alternative Deployments**

**Vercel:**
1. Go to https://vercel.com
2. Import from GitHub
3. Select TaskBuddy repository
4. Click Deploy

**Netlify:**
1. Go to https://netlify.com
2. Connect GitHub
3. Select TaskBuddy
4. Deploy

---

## 📱 Responsive Design

TaskBuddy is fully responsive:
- **Desktop:** Full-width container (500px max)
- **Tablet:** Optimized layout for touch
- **Mobile:** Stacked layout, full-width inputs

---

## 🎯 Future Enhancements

- [ ] Add due dates to tasks
- [ ] Task categories with filtering
- [ ] Search functionality
- [ ] Edit existing tasks
- [ ] Task tags
- [ ] Recurring tasks
- [ ] Task reminders/notifications
- [ ] Export tasks to PDF/CSV
- [ ] Cloud sync (Firebase/Backend)
- [ ] Collaborative tasks
- [ ] Mobile app version
- [ ] Task timer/Pomodoro integration

---

## 🐛 Known Issues

- None currently! If you find any, please report them.

---

## 💡 Tips & Tricks

1. **Multiple Categories:** Use categories to organize different types of tasks
2. **Priority Levels:** Mark important tasks as "High" priority
3. **Dark Mode:** Better for night-time use, easy on the eyes
4. **Local Storage:** Your tasks are saved - no internet needed!
5. **Progress Tracking:** Check your progress bar to stay motivated

---

## 🤝 Contributing

Want to improve TaskBuddy? Contributions are welcome!

### **How to Contribute:**
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the **MIT License**.

---

## 👨‍💻 Author

**Gokul** - Frontend Developer

- **GitHub:** https://github.com/Gokull-23
- **LinkedIn:** https://www.linkedin.com/in/gokull23/

---

## 🙏 Acknowledgments

- React documentation
- Vite for fast build tooling
- GitHub Pages for hosting
- All contributors and users

---

## 📞 Support

If you need help:
1. Check the [Issues](https://github.com/Gokull-23/TaskBuddy/issues) section
2. Create a new issue with detailed description
3. Check existing documentation

---

## 📊 Project Stats

- **Total Components:** 5
- **Lines of Code:** ~500
- **Build Size:** ~194KB (gzipped: ~61KB)
- **Load Time:** < 1 second

---

## 🎊 Conclusion

TaskBuddy is a great starter project for learning React fundamentals including:
- Component composition
- State management with hooks
- Local storage
- CSS styling
- Event handling
- Conditional rendering

Happy task managing! 🚀

---

**Last Updated:** June 2026  
**Version:** 1.0.0
