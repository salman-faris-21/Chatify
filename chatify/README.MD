# Full-Stack Chat Application

A full-stack real-time chat application built using the MERN stack with custom authentication, real-time communication, and media handling. The project demonstrates end-to-end development, including frontend, backend, database integration, and deployment readiness.

---

## Overview

This application enables users to register, log in, and communicate in real time. It includes features such as online/offline presence, media sharing, and email notifications. The system is designed with scalability and clean architecture in mind.

---

## Features

- Custom JWT-based authentication (no third-party auth providers)
- Real-time messaging using Socket.io
- Online and offline user presence tracking
- Sound notifications for messages and typing events (toggle supported)
- Welcome emails sent on user signup
- Image upload and storage using Cloudinary
- RESTful API built with Node.js and Express
- MongoDB for persistent data storage
- API rate limiting for security
- Responsive UI built with React, Tailwind CSS, and DaisyUI
- State management using Zustand
- Version control using Git and GitHub

---

## Tech Stack

**Frontend**
- React
- Tailwind CSS
- DaisyUI
- Zustand

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB

**Other Tools and Services**
- Socket.io (real-time communication)
- Cloudinary (image uploads)
- Resend (email service)
- Arcjet (rate limiting)

---

## Project Structure

```
chatify/
 └── client/
      └── my-app/
           ├── src/
           ├── public/
           ├── package.json
```

---

## Environment Variables

### Backend (`/backend`)

Create a `.env` file in the backend directory and configure the following:

```
PORT=3000
MONGO_URI=your_mongo_uri_here
NODE_ENV=development
JWT_SECRET=your_jwt_secret

RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=your_email_from_address
EMAIL_FROM_NAME=your_email_from_name

CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

ARCJET_KEY=your_arcjet_key
ARCJET_ENV=development
```

---

## Running the Application

### Backend

```
cd backend
npm install
npm run dev
```

### Frontend

```
cd client/my-app
npm install
npm run dev
```

---

## Key Highlights

- Clean separation of frontend and backend
- Real-time architecture using WebSockets
- Secure authentication using JWT
- Scalable and modular code structure
- Production-ready integrations (email, media, rate limiting)

---

## Future Improvements

- Group chat functionality
- Message read receipts
- File sharing support
- Deployment with CI/CD pipeline
