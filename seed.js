require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./src/config/db');
const Question = require('./src/models/Question');

const sampleQuestions = [
  {
    questionText: "Which programming language is known as the 'backbone of web interactivity'?",
    options: ["Python", "HTML", "JavaScript", "C++"],
    correctAnswerIndex: 2 // JavaScript
  },
  {
    questionText: "What does REST stand for in API design?",
    options: [
      "Representational State Transfer",
      "Resource Exchange System Terminals",
      "Real-time Event Stream Transmission",
      "Responsive System Token"
    ],
    correctAnswerIndex: 0 // Representational State Transfer
  },
  {
    questionText: "Which HTTP method is structurally designed to be idempotent for updates?",
    options: ["POST", "PUT", "GET", "DELETE"],
    correctAnswerIndex: 1 // PUT
  },
  {
    questionText: "In MongoDB, what represents a single record or data row?",
    options: ["Collection", "Field", "Document", "Table"],
    correctAnswerIndex: 2 // Document
  }
];

const seedDatabase = async () => {
  await connectDB();
  try {
    // Clear out any pre-existing questions to avoid duplicates
    await Question.deleteMany();
    console.log('🧹 Old quiz questions cleared.');

    // Seed the database
    await Question.insertMany(sampleQuestions);
    console.log('🚀 Database populated with tech trivia successfully!');
    
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();