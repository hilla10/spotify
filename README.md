# 🎵 Spotify Clone – Full-Stack Music Streaming Platform

A modern **full-stack Spotify-like music streaming web app** built with **Node.js, Express, MongoDB, and React (TypeScript)**.  
It features **real-time music playback, admin music management, and live chat between users**, powered by **Socket.IO**.

---

## 🚀 Live Demo

🎧 [spotify](https://spotify-u50i.onrender.com/)

## ![Screenshot](./screenshot-for-readme.png)

## ✨ Key Features

### 👩‍💼 Admin Features

- Add, and delete **albums** and **songs**
- Upload music and images via **Cloudinary**
- Manage users and chat sessions

### 🎧 User Features

- **Stream songs** (Play / Pause)
- **Real-time live chat** with other users via Socket.IO
- Browse albums and tracks
- Secure **Clerk Authentication**
- Responsive UI for all devices

### 🧠 Real-Time & Cloud Features

- **Socket.IO** for real-time chat and live status updates
- **Cloudinary** for music and image storage
- **MongoDB Atlas** for scalable data storage

---

## 🧰 Tech Stack

### 🖥️ Frontend

- ⚛️ **React.js (TypeScript)**
- 🎨 **Tailwind CSS**
- ⚡ **Zustand** (State Management)
- 🧩 **shadcn/ui**
- 🔑 **Clerk** (Authentication)
- 🔗 **Axios** (API Calls)
- 💬 **Socket.IO Client**

### 🗄️ Backend

- 🟩 **Node.js + Express.js**
- 🍃 **MongoDB (Mongoose)**
- 🔑 **Clerk** (Auth Middleware)
- ☁️ **Cloudinary** (File Storage)
- ⚡ **Socket.IO** (Real-Time Communication)

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/hilla10/spotify.git
cd spotify
```

### 2️⃣ Backend Setup

```
cd backend
npm install
```

#### Create a .env file inside backend/

```
PORT=5000
ADMIN_EMAIL=your_email_address
MONGODB_URI=your_mongodb_uri

CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_secret

NODE_ENV=development

```

#### Start Backend:

```
npm run dev
```

### 3️⃣ Frontend Setup

```
cd frontend
npm install
```

Create a .env file inside frontend/

```
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

#### Start Frontend:

```
npm run dev
```

🧠 What I Learned

- Building and deploying a real-time full-stack music platform

- Managing file uploads using Cloudinary

- Implementing Socket.IO for live chat and real-time playback sync

- Integrating Clerk authentication with both client & server

- Designing responsive UIs using Tailwind and shadcn/ui

- Organizing a Node.js + React (Vite) monorepo structure

🧑‍💻 Author

- Hailemichael Negusse

- **GitHub**: hilla10

- **Portfolio**: portfolio-rho-gules-15.vercel.app

📜 License

This project is open-source and available under the MIT License.

💡 Future Improvements

🎶 Add playlists & favorite songs

📱 Mobile PWA version

🗣️ Voice-controlled playback

🔔 Notifications for live chat messages
