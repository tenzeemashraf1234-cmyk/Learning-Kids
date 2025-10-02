import React, { useState } from "react";
import "./AnimalQuiz.css";

function AnimalQuiz() {
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const quizData = [
    {
      question: "What animal is this?",
      image: "/Images/lion.jpg",
      correctAnswer: "Lion",
      options: ["Lion", "Tiger", "Bear", "Elephant"],
    },
    {
      question: "What animal is this?",
      image: "https://images.unsplash.com/photo-1601758003122-58b9db2c8580?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60",
      correctAnswer: "Elephant",
      options: ["Giraffe", "Elephant", "Zebra", "Monkey"],
    },
    {
      question: "What animal is this?",
      image: "https://cdn.pixabay.com/photo/2016/11/29/04/19/giraffe-1868917_1280.jpg",
      correctAnswer: "Giraffe",
      options: ["Horse", "Cheetah", "Giraffe", "Rhinoceros"],
    },
    {
      question: "What animal is this?",
      image: "https://cdn.pixabay.com/photo/2016/11/29/04/19/monkey-1868918_1280.jpg",
      correctAnswer: "Monkey",
      options: ["Monkey", "Panda", "Wolf", "Deer"],
    },
  ];

  const handleAnswer = (selectedOption) => {
    const isCorrect = selectedOption === quizData[currentQuestion].correctAnswer;
    setFeedback(isCorrect ? "Correct! 🎉" : "Try Again! 😊");
    if (isCorrect) {
      setScore(score + 1);
    }
    setTimeout(() => {
      setFeedback(null);
      if (currentQuestion < quizData.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setCurrentQuestion(0);
        setScore(0);
      }
    }, 1500);
  };

  return (
    <div className="animal-quiz">
      <h1>Animal Quiz 🐘</h1>
      <p>Score: {score}/{quizData.length}</p>
      <div className="question-section">
        <h2>{quizData[currentQuestion].question}</h2>
        <img
          src={quizData[currentQuestion].image}
          alt={`Illustration of ${quizData[currentQuestion].correctAnswer}`}
          className="quiz-image"
        />
      </div>
      <div className="options-grid">
        {quizData[currentQuestion].options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            className="option-button"
            aria-label={`Select ${option} as the answer`}
          >
            {option}
          </button>
        ))}
      </div>
      {feedback && (
        <div className="feedback-display">
          <h3>{feedback}</h3>
        </div>
      )}
    </div>
  );
}

export default AnimalQuiz;
