# QuickGPT 🤖

A full-stack AI chat application built with the MERN stack, featuring text generation, AI image generation, and a community gallery.
<img width="1863" height="1051" alt="demo" src="https://github.com/user-attachments/assets/1d569883-e7be-4ed9-aa7d-39be66d3f16f" />


## 🌟 Features

- **AI Text Chat** — Chat with an AI powered by Google Gemini
- **AI Image Generation** — Generate images from text prompts using ImageKit
- **Community Gallery** — Browse and share AI-generated images
- **Credit System** — Purchase credits via Stripe to use AI features
- **Authentication** — Secure JWT-based user authentication
- **Dark Mode** — Toggle between light and dark themes
- **Chat History** — Save, search, and delete past conversations

## 🛠️ Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- Axios
- React Router DOM
- React Hot Toast

**Backend**
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- JWT Authentication
- Bcrypt.js

**APIs & Services**
- Google Gemini API (AI text generation)
- ImageKit (AI image generation & storage)
- Stripe (payment processing)

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- ImageKit account
- Google Gemini API key
- Stripe account

`



## 📁 Project Structure

```
QuickGPT/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # React context (AppContext)
│   │   ├── pages/          # Page components
│   │   └── assets/         # Static assets
│   └── ...
├── server/                 # Express backend
│   ├── configs/            # DB, ImageKit, OpenAI config
│   ├── controllers/        # Route controllers
│   ├── middlewares/        # Auth middleware
│   ├── models/             # Mongoose models
│   └── routes/             # API routes
└── ...
```


## 📄 License

This project is for educational purposes.
