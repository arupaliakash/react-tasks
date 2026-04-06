# 🛍️ ShopZone

A responsive product listing app built with **React**, **Vite**, and **Tailwind CSS**, using the [Fake Store API](https://fakestoreapi.com/).

## 🚀 Features

- Browse all products on the home page
- Click any product to view its details
- Responsive design — works on mobile, tablet and desktop
- Loading spinner while fetching data
- Graceful error handling with **No Data Found** screen
- 404 page for unknown routes

## 🛠️ Tech Stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [React Router v6](https://reactrouter.com/)
- [Fake Store API](https://fakestoreapi.com/)

## 📦 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/arupaliakash/react-tasks.git
cd react-tasks
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
src/
├── pages/
│   ├── ProductList.jsx     # Home page — lists all products
│   ├── ProductDetail.jsx   # Detail page — single product view
│   └── NotFound.jsx        # 404 page
├── App.jsx                 # Routes
├── main.jsx                # Entry point
└── index.css               # Tailwind CSS
```

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
