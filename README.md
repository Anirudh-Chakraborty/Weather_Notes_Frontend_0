# Notes + Weather Dashboard 🌦️📝

A simple **full-stack web application** built with **React + Vite** that allows users to **create and store notes in MongoDB** while also viewing the **weather of any city** through a weather dashboard.

The application combines **productivity (notes)** with **real-time weather information** in a clean split-screen interface.

---

## Features

### 📝 Notes System

* Create and save notes
* Notes are stored in **MongoDB database**
* Notes persist even after refreshing the page
* Simple writing interface

### 🌦️ Weather Dashboard

* Search weather by **city name**
* Displays:

  * Temperature
  * Weather condition
  * Humidity
  * Wind speed
* Weather panel located on the **right side of the screen**

---

## Tech Stack

### Frontend

* **React**
* **Vite**
* **JavaScript (ES6+)**
* **CSS / Tailwind (if used)**

### Backend

* **Node.js**
* **Express.js**
* **MongoDB**

### APIs

* **Weather API** (for city weather data)

---

## Project Structure

```
src
 ├─ components
 │   ├─ Editor.jsx
 │   ├─ Sidebar.jsx
 │   ├─ Layout.jsx
 │   └─ WeatherPanel.jsx
 │
 ├─ App.jsx
 ├─ main.jsx
 └─ styles
```

Backend (example):

```
backend
 ├─ server.js
 ├─ routes
 ├─ models
 └─ controllers
```

---

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-link>
```

### 2. Navigate to the project folder

```bash
cd notes-weather-dashboard
```

### 3. Install dependencies

Frontend:

```bash
npm install
```

Backend:

```bash
cd backend
npm install
```

---

## Running the Project

Start the backend server:

```bash
npm start
```

Start the frontend:

```bash
npm run dev
```

---

## How It Works

1. Users write notes in the **notes editor**.
2. The notes are sent to the **Node.js backend**.
3. The backend stores the notes in **MongoDB**.
4. The weather panel fetches **live weather data** using a weather API.
5. React manages UI updates using **useState** and **useEffect**.

---

## Learning Goals

This project helped practice:

* Building a **React frontend**
* Creating a **Node.js + Express backend**
* Connecting an application to **MongoDB**
* Making **API requests**
* Managing state in React
* Structuring a small **full-stack application**

---

## Possible Improvements

* Add **edit/delete notes**
* Save user notes with **authentication**
* Add **5-day weather forecast**
* Add **dark/light mode**
* Deploy using **Vercel + MongoDB Atlas**

---

## Author

**Anirudh Chakraborty**

---