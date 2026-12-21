# Medicine Reminder Application using MERN Stack

## Project Description
The Medicine Reminder Application is a web-based application developed using the MERN Stack. It helps users manage their medicines and remember to take them on time.

Users can register, log in, add medicine details, view their medicine list, edit medicine information, and delete medicines.

## Technologies Used

### Frontend
- React.js
- Vite
- Bootstrap
- CSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Features
- User Registration
- User Login and Authentication
- Dashboard
- Add Medicine Details
- View Medicine List
- Edit Medicine Details
- Delete Medicine
- Update Medicine Status (Taken / Pending)
- Store Medicine Details in MongoDB

## Project Structure

```text
Capstone_Project/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ssaranya71657-collab/Capstone_Project.git
cd Capstone_Project
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the server folder and add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Run the Backend

```bash
cd server
npm run dev
```

### 6. Run the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

## Project Objective

The main objective of this project is to help users organize their medicine schedules and track their medicine-taking status through a simple and user-friendly web application.

## Conclusion

The Medicine Reminder Application provides an easy way to manage medicine details and track medicine status using MERN Stack technologies.
