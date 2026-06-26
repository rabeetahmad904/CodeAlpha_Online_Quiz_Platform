const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

// @desc    Get all questions (with answers redacted for client safety)
// @route   GET /api/quiz
router.get('/', async (req, res) => {
  try {
    // Project only text and options, explicitly excluding the correct answer index
    const questions = await Question.find().select('-correctAnswerIndex');
    return res.status(200).json(questions);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// @desc    Submit answers and calculate evaluation scorecard
// @route   POST /api/quiz/submit
router.post('/submit', async (req, res) => {
  const { submissions } = req.body; // Expects an array: [{ questionId: "...", selectedIndex: 2 }]

  if (!submissions || !Array.isArray(submissions)) {
    return res.status(400).json({ error: "Invalid layout. Please provide a 'submissions' array." });
  }

  try {
    let score = 0;
    const totalQuestions = await Question.countDocuments();
    const evaluationReport = [];

    for (const item of submissions) {
      const question = await Question.findById(item.questionId);
      
      if (question) {
        const isCorrect = question.correctAnswerIndex === item.selectedIndex;
        if (isCorrect) score++;

        evaluationReport.push({
          questionId: question._id,
          questionText: question.questionText,
          yourAnswerIndex: item.selectedIndex,
          correctAnswerIndex: question.correctAnswerIndex,
          isCorrect: isCorrect
        });
      }
    }

    const percentage = ((score / totalQuestions) * 100);

    return res.status(200).json({
      summary: {
        totalQuestions,
        correctAnswers: score,
        scorePercentage: `${percentage.toFixed(1)}%`,
        passed: percentage >= 70
      },
      detailedBreakdown: evaluationReport
    });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

module.exports = router;