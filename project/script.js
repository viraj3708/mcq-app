// MCQ Quiz App JavaScript

class QuizApp {
    constructor() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.isQuizActive = false;
        
        this.initializeElements();
        this.bindEvents();
        this.showStartScreen();
    }

    initializeElements() {
        // Screens
        this.startScreen = document.getElementById('start-screen');
        this.questionScreen = document.getElementById('question-screen');
        this.resultsScreen = document.getElementById('results-screen');
        this.reviewScreen = document.getElementById('review-screen');

        // Buttons
        this.startBtn = document.getElementById('start-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.prevBtn = document.getElementById('prev-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.reviewBtn = document.getElementById('review-btn');
        this.backToResultsBtn = document.getElementById('back-to-results-btn');

        // Content elements
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.currentQuestionSpan = document.getElementById('current-question');
        this.totalQuestionsSpan = document.getElementById('total-questions');
        this.currentScoreSpan = document.getElementById('current-score');
        this.progressFill = document.getElementById('progress-fill');

        // Results elements
        this.finalScore = document.getElementById('final-score');
        this.finalTotal = document.getElementById('final-total');
        this.scorePercentage = document.getElementById('score-percentage');
        this.performanceMessage = document.getElementById('performance-message');
        this.correctCount = document.getElementById('correct-count');
        this.incorrectCount = document.getElementById('incorrect-count');

        // Review elements
        this.reviewContainer = document.getElementById('review-container');
    }

    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startQuiz());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.prevBtn.addEventListener('click', () => this.prevQuestion());
        this.restartBtn.addEventListener('click', () => this.restartQuiz());
        this.reviewBtn.addEventListener('click', () => this.showReview());
        this.backToResultsBtn.addEventListener('click', () => this.showResults());
    }

    showStartScreen() {
        this.hideAllScreens();
        this.startScreen.classList.add('active');
        this.totalQuestionsSpan.textContent = questions.length;
    }

    startQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.isQuizActive = true;
        
        this.hideAllScreens();
        this.questionScreen.classList.add('active');
        this.showQuestion();
        this.updateProgress();
    }

    showQuestion() {
        const question = questions[this.currentQuestionIndex];
        
        this.questionText.textContent = question.question;
        this.currentQuestionSpan.textContent = this.currentQuestionIndex + 1;
        this.currentScoreSpan.textContent = this.score;
        
        // Clear and populate options
        this.optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = this.createOptionElement(option, index);
            this.optionsContainer.appendChild(optionElement);
        });

        this.updateNavigationButtons();
        this.updateProgress();
    }

    createOptionElement(optionText, index) {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.dataset.index = index;
        
        const letter = String.fromCharCode(65 + index); // A, B, C, D
        optionDiv.innerHTML = `
            <span class="option-letter">${letter}</span>
            <span class="option-text">${optionText}</span>
        `;
        
        optionDiv.addEventListener('click', () => this.selectOption(index));
        
        // Restore previous selection if exists
        if (this.userAnswers[this.currentQuestionIndex] !== undefined && 
            this.userAnswers[this.currentQuestionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        
        return optionDiv;
    }

    selectOption(selectedIndex) {
        // Remove previous selection
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Add selection to clicked option
        document.querySelector(`[data-index="${selectedIndex}"]`).classList.add('selected');
        
        // Store user answer
        this.userAnswers[this.currentQuestionIndex] = selectedIndex;
        
        // Enable next button
        this.nextBtn.disabled = false;
    }

    nextQuestion() {
        if (this.userAnswers[this.currentQuestionIndex] === undefined) {
            alert('Please select an answer before proceeding.');
            return;
        }

        if (this.currentQuestionIndex < questions.length - 1) {
            this.currentQuestionIndex++;
            this.showQuestion();
        } else {
            this.finishQuiz();
        }
    }

    prevQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.showQuestion();
        }
    }

    updateNavigationButtons() {
        this.prevBtn.disabled = this.currentQuestionIndex === 0;
        this.nextBtn.disabled = this.userAnswers[this.currentQuestionIndex] === undefined;
        
        // Change next button text for last question
        if (this.currentQuestionIndex === questions.length - 1) {
            this.nextBtn.textContent = 'Finish Quiz';
        } else {
            this.nextBtn.textContent = 'Next';
        }
    }

    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / questions.length) * 100;
        this.progressFill.style.width = `${progress}%`;
    }

    finishQuiz() {
        this.isQuizActive = false;
        this.calculateScore();
        this.showResults();
    }

    calculateScore() {
        this.score = 0;
        
        questions.forEach((question, index) => {
            if (this.userAnswers[index] === question.correctAnswer) {
                this.score++;
            }
        });
    }

    showResults() {
        this.hideAllScreens();
        this.resultsScreen.classList.add('active');
        
        const percentage = Math.round((this.score / questions.length) * 100);
        const incorrectAnswers = questions.length - this.score;
        
        this.finalScore.textContent = this.score;
        this.finalTotal.textContent = questions.length;
        this.scorePercentage.textContent = `${percentage}%`;
        this.correctCount.textContent = this.score;
        this.incorrectCount.textContent = incorrectAnswers;
        
        // Performance message
        let message = '';
        if (percentage >= 90) {
            message = '🏆 Outstanding! You\'re a quiz master!';
        } else if (percentage >= 80) {
            message = '🎉 Excellent work! Great knowledge!';
        } else if (percentage >= 70) {
            message = '👍 Good job! You did well!';
        } else if (percentage >= 60) {
            message = '👌 Not bad! Keep studying!';
        } else {
            message = '📚 Keep learning! Practice makes perfect!';
        }
        
        this.performanceMessage.textContent = message;
    }

    showReview() {
        this.hideAllScreens();
        this.reviewScreen.classList.add('active');
        this.generateReview();
    }

    generateReview() {
        this.reviewContainer.innerHTML = '';
        
        questions.forEach((question, index) => {
            const reviewDiv = document.createElement('div');
            reviewDiv.className = 'review-question';
            
            const userAnswer = this.userAnswers[index];
            const correctAnswer = question.correctAnswer;
            const isCorrect = userAnswer === correctAnswer;
            
            reviewDiv.innerHTML = `
                <h3>Question ${index + 1}: ${question.question}</h3>
                <div class="review-options">
                    ${question.options.map((option, optIndex) => {
                        let className = 'review-option';
                        if (optIndex === correctAnswer) {
                            className += ' correct-answer';
                        }
                        if (optIndex === userAnswer && !isCorrect) {
                            className += ' wrong-answer';
                        }
                        if (optIndex === userAnswer) {
                            className += ' user-answer';
                        }
                        
                        const letter = String.fromCharCode(65 + optIndex);
                        let prefix = '';
                        if (optIndex === userAnswer) {
                            prefix = isCorrect ? '✅ Your answer: ' : '❌ Your answer: ';
                        } else if (optIndex === correctAnswer) {
                            prefix = '✅ Correct answer: ';
                        }
                        
                        return `<div class="${className}">${prefix}${letter}) ${option}</div>`;
                    }).join('')}
                </div>
                <div class="explanation">
                    <strong>Explanation:</strong> ${question.explanation}
                </div>
            `;
            
            this.reviewContainer.appendChild(reviewDiv);
        });
    }

    restartQuiz() {
        this.showStartScreen();
    }

    hideAllScreens() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
    }
}

// Initialize the quiz app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});