# 🍎 macOS Portfolio Experience

![Portfolio Banner](https://res.cloudinary.com/dhclr2ufn/image/upload/v1770110396/Screenshot_2026-02-03_134931_awbsc0.png)

> _An immersive, interactive portfolio website crafted to replicate the macOS desktop experience on the web._

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-Animations-88CE02?style=for-the-badge&logo=greensock)](https://greensock.com/)
[![Netlify](https://img.shields.io/badge/Netlify-Deployed-00C7B7?style=for-the-badge&logo=netlify)](https://www.netlify.com/)

---

## 🌟 Overview

Welcome to my digital playground! This project isn't just a portfolio; it's a **fully functional operating system simulation** running in your browser. It showcases my skills in frontend development, UI/UX design, and complex state management. Use the **Dock**, open **Apps**, drag windows, and explore my work in a familiar, intuitive environment.

## ✨ Key Features

- **🖥️ Desktop Simulation**: A pixel-perfect recreation of a desktop environment with a functional Dock, Menu Bar, and Window Manager.
- **🚀 Smooth Animations**: Powered by **GSAP** for buttery smooth window opening, closing, minimizing, and dragging effects.
- **📂 Interactive Apps**:
  - **Finder**: Navigate through file directories.
  - **Safari**: Browse embedded web content.
  - **Terminal**: Run mock commands and explore the system via CLI.
  - **Gallery**: View my design and project images.
  - **Resume**: Integrated PDF viewer to read my CV.
  - **Contact**: Minimalist contact form.
- **🖱️ Custom Cursor**: specialized `ArrowPointer` with dynamic rotation logic for a premium feel.
- **⚡ Blazing Fast**: Built with **Vite** for instant HMR and optimized builds.
- **📱 Responsive**: Adapts gracefully to different screen sizes (with specific mobile optimizations).

---

## 🛠️ Tech Stack & Libraries

This project leverages the bleeding edge of the React ecosystem:

| Category         | Technology           | Usage                                                        |
| :--------------- | :------------------- | :----------------------------------------------------------- |
| **Core**         | **React 19**         | Component-based architecture.                                |
| **Build Tool**   | **Vite**             | Next-generation frontend tooling.                            |
| **Styling**      | **Tailwind CSS 4**   | Utility-first CSS for rapid UI development.                  |
| **Animation**    | **GSAP (GreenSock)** | Complex timelines, draggable windows, and motion.            |
| **State**        | **Zustand**          | Lightweight, fast state management for window focus/z-index. |
| **Icons**        | **Lucide React**     | Beautiful, consistent svg icons.                             |
| **Utilities**    | **Day.js**           | Date & time formatting.                                      |
| **Immutability** | **Immer**            | Handling complex state updates safely.                       |
| **PDF**          | **React-PDF**        | Rendering PDF resumes directly in the app.                   |

---

## 🚀 Getting Started

Clone the repository and spin up the development server in seconds.

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/your-username/portfolio-macos.git

# 2. Enter the directory
cd portfolio-macos

# 3. Install dependencies
npm install
```

### Development

```bash
# Start the Vite dev server
npm run dev
```

Visit `http://localhost:5173` to see the magic.

---

## 🏗️ Workflow & Architecture

The project follows a modular "Operating System" architecture:

1.  **Boot Sequence**: The `BootLoader` component mimics a system startup before mounting the main OS interface.
2.  **Window Management (Zustand)**:
    - A global store tracks which apps are `open`, `minimized`, or `active`.
    - Clicking an app in the `Dock` triggers the store to mount the corresponding Window component.
    - **Auto-Z-Index**: Clicking a window brings it to the front by dynamically calculating z-index values.
3.  **Component Structure**:
    - `src/components`: Core OS UI (Navbar, Dock, BootLoader).
    - `src/windows`: Individual "App" contents (Terminal, Safari, etc.).
    - `src/store`: Global state definitions.
4.  **Deployment**: Configured for **Netlify** with a `netlify.toml` ensuring clean SPA routing and optimized caching.

---

## 📦 Building for Production

To create an optimized static build:

```bash
npm run build
```

The output will be in the `/dist` folder, ready for deployment.

---

## 🎨 Credits

Designed and developed with ❤️ by **Fahad Asfaque**.

_Inspired by the elegance of macOS._

---

_Note: This project is for educational and portfolio purposes and is not affiliated with Apple Inc._

