

# 📚 Language Learning Platform

A full-stack language learning web application where users can learn lessons, attempt quizzes, and track their progress over time.

The platform supports:
- Lesson-based quizzes
- Global quizzes
- Progress tracking
- Quiz history with detailed feedback

---

## 🚀 Features

- 🔐 User authentication (JWT based)
- 📘 Lessons with quizzes
- 📝 Global quizzes
- 📊 Progress dashboard
  - Lessons completed
  - Quizzes attempted
  - Correct answers
  - Accuracy percentage
- 🕒 Quiz history with:
  - Score per quiz
  - Attempt date
  - Question-wise feedback

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- React Router
- Context API
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication

---

## 📂 Project Structure

```

project-root/
│
├── client/              # Frontend (React + Vite)
│   ├── src/
│   ├── .gitignore
│   └── README.md
│
├── server/              # Backend (Node + Express)
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── .env             # Environment variables (ignored)
│   └── index.js
│
├── .gitignore            # Global git ignore
└── README.md             # Project documentation

````

---

## 🔐 Environment Variables

Create a `.env` file inside the `server/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
````

⚠️ `.env` is ignored by Git and should **never** be committed.

---

## ▶️ Running the Project Locally

### 1️⃣ Backend

```bash
cd server
npm install
npm run dev
```

### 2️⃣ Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

Backend runs on: `http://localhost:5000`

---

## 📈 Future Improvements

* Vocabulary bank from completed quizzes
* Learned words / phrases section
* Daily streaks
* Leaderboard
* Quiz difficulty levels

---

## 🤝 Contributing

This project is currently under active development.
Contributions and suggestions are welcome.

---

## 📄 License

This project is for educational purposes.

## 📬 Contact

If you have any questions, suggestions, or feedback regarding this project, feel free to reach out:

- **Name:**  Intaza Chaudhary  
- **Email:**  intazachaudhary@gmail.com  
- **Github:** [Intaza](https://github.com/Intaza)
 
I’m always open to learning and improving this project 🙂

## 🙏 Thank You

Thank you for taking the time to check out this project!

This application was built as part of a learning journey in full-stack web development.  
Any feedback, ideas, or suggestions are highly appreciated.

Happy coding! 🚀

---