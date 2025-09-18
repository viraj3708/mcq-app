// EduMCQ - Smart Learning Platform Main Application

class EduMCQApp {
    constructor() {
        this.currentScreen = 'login';
        this.currentQuestionIndex = 0;
        this.currentQuiz = null;
        this.userAnswers = [];
        this.score = 0;
        
        this.initializeApp();
        this.bindEvents();
    }

    initializeApp() {
        console.log('EduMCQ App Initialized');
        this.showScreen('login-screen');
        this.updateBreadcrumb('Welcome');
    }

    // Event binding
    bindEvents() {
        // Login form
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Board selection
        document.querySelectorAll('[data-board]').forEach(card => {
            card.addEventListener('click', (e) => {
                const board = e.currentTarget.dataset.board;
                this.selectBoard(board);
            });
        });

        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabId = e.currentTarget.dataset.tab;
                this.switchTab(tabId);
            });
        });

        // Navigation buttons
        document.getElementById('back-to-chapters').addEventListener('click', () => {
            this.showChapterSelection();
        });

        document.getElementById('logout-btn').addEventListener('click', () => {
            this.logout();
        });

        // Add Back and Home button functionality
        this.addNavigationButtons();

        // Quiz navigation
        document.getElementById('exit-quiz').addEventListener('click', () => {
            this.exitQuiz();
        });

        document.getElementById('next-btn').addEventListener('click', () => {
            this.nextQuestion();
        });

        document.getElementById('prev-btn').addEventListener('click', () => {
            this.prevQuestion();
        });

        // Results buttons
        document.getElementById('restart-quiz-btn').addEventListener('click', () => {
            this.restartQuiz();
        });

        document.getElementById('review-answers-btn').addEventListener('click', () => {
            this.showReview();
        });

        document.getElementById('back-to-content-btn').addEventListener('click', () => {
            this.showContentScreen();
        });

        document.getElementById('close-review-btn').addEventListener('click', () => {
            this.showResults();
        });
    }

    // User authentication
    handleLogin() {
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;

        if (!username || !email) {
            alert('Please fill in all fields');
            return;
        }

        currentUser.name = username;
        currentUser.email = email;

        document.getElementById('user-name').textContent = username;
        document.getElementById('logout-btn').style.display = 'block';

        // Show success message instead of auto-navigation
        this.showLoginSuccess();
    }

    // Show login success with option to continue
    showLoginSuccess() {
        const loginForm = document.getElementById('login-form');
        
        // Replace the form with success message and continue button
        loginForm.innerHTML = `
            <div class="login-success">
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>Welcome, ${currentUser.name}!</h3>
                <p>Login successful! Ready to start learning?</p>
                <button type="button" class="btn btn-primary" id="continue-btn">
                    <i class="fas fa-arrow-right"></i> Continue to Board Selection
                </button>
                <button type="button" class="btn btn-secondary" id="stay-btn">
                    <i class="fas fa-user-edit"></i> Change Details
                </button>
            </div>
        `;

        // Add event listeners for the new buttons
        document.getElementById('continue-btn').addEventListener('click', () => {
            this.showBoardSelection();
        });

        document.getElementById('stay-btn').addEventListener('click', () => {
            this.resetLoginForm();
        });
    }

    // Reset login form to original state
    resetLoginForm() {
        const loginForm = document.getElementById('login-form');
        
        loginForm.innerHTML = `
            <div class="input-group">
                <i class="fas fa-user"></i>
                <input type="text" id="username" placeholder="Enter your name" required value="${currentUser.name}">
            </div>
            <div class="input-group">
                <i class="fas fa-envelope"></i>
                <input type="email" id="email" placeholder="Enter your email" required value="${currentUser.email}">
            </div>
            <button type="submit" class="btn btn-primary">
                <i class="fas fa-arrow-right"></i> Start Learning
            </button>
        `;

        // Re-bind the submit event
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
    }

    logout() {
        currentUser = {
            name: '',
            email: '',
            selectedBoard: '',
            selectedClass: '',
            selectedSubject: '',
            selectedChapter: '',
            progress: {}
        };

        document.getElementById('user-name').textContent = 'Guest';
        document.getElementById('logout-btn').style.display = 'none';
        
        // Reset the login form to original state
        this.resetLoginForm();

        this.showScreen('login-screen');
        this.updateBreadcrumb('Welcome');
    }

    // Board selection
    showBoardSelection() {
        this.showScreen('board-screen');
        this.updateBreadcrumb('Select Board');
    }

    selectBoard(boardId) {
        currentUser.selectedBoard = boardId;
        const boardInfo = boards[boardId];
        this.updateBreadcrumb(`${boardInfo.name} > Select Class`);
        this.showClassSelection();
    }

    // Class selection
    showClassSelection() {
        this.showScreen('class-screen');
        this.renderClassGrid();
    }

    renderClassGrid() {
        const classGrid = document.querySelector('.class-grid');
        classGrid.innerHTML = '';

        const selectedBoard = boards[currentUser.selectedBoard];
        
        selectedBoard.classes.forEach(classNum => {
            const classCard = document.createElement('div');
            classCard.className = 'selection-card class-card';
            classCard.innerHTML = `
                <div class="card-icon">
                    <i class="fas fa-graduation-cap"></i>
                </div>
                <h3>Class ${classNum}</h3>
                <p>Grade ${classNum} curriculum</p>
                <span class="card-badge">Level ${classNum}</span>
            `;
            
            classCard.addEventListener('click', () => {
                this.selectClass(classNum);
            });
            
            classGrid.appendChild(classCard);
        });
    }

    selectClass(classNum) {
        currentUser.selectedClass = classNum;
        const boardInfo = boards[currentUser.selectedBoard];
        this.updateBreadcrumb(`${boardInfo.name} > Class ${classNum} > Select Subject`);
        this.showSubjectSelection();
    }

    // Subject selection
    showSubjectSelection() {
        this.showScreen('subject-screen');
        this.renderSubjectGrid();
    }

    renderSubjectGrid() {
        const subjectGrid = document.querySelector('.subject-grid');
        subjectGrid.innerHTML = '';

        const classSubjects = subjects[currentUser.selectedClass] || subjects[10];
        
        classSubjects.forEach(subject => {
            const subjectCard = document.createElement('div');
            subjectCard.className = 'selection-card subject-card';
            subjectCard.style.borderTop = `4px solid ${subject.color}`;
            subjectCard.innerHTML = `
                <div class="card-icon" style="color: ${subject.color}">
                    <i class="${subject.icon}"></i>
                </div>
                <h3>${subject.name}</h3>
                <p>Explore ${subject.name.toLowerCase()} concepts</p>
                <span class="card-badge" style="background-color: ${subject.color}">Start Learning</span>
            `;
            
            subjectCard.addEventListener('click', () => {
                this.selectSubject(subject.id);
            });
            
            subjectGrid.appendChild(subjectCard);
        });
    }

    selectSubject(subjectId) {
        currentUser.selectedSubject = subjectId;
        const boardInfo = boards[currentUser.selectedBoard];
        const subjectName = subjects[currentUser.selectedClass].find(s => s.id === subjectId).name;
        this.updateBreadcrumb(`${boardInfo.name} > Class ${currentUser.selectedClass} > ${subjectName} > Select Chapter`);
        this.showChapterSelection();
    }

    // Chapter selection
    showChapterSelection() {
        this.showScreen('chapter-screen');
        this.renderChapterGrid();
    }

    renderChapterGrid() {
        const chapterGrid = document.querySelector('.chapter-grid');
        chapterGrid.innerHTML = '';

        const subjectChapters = chapters[currentUser.selectedSubject]?.[currentUser.selectedClass] || [];
        
        if (subjectChapters.length === 0) {
            chapterGrid.innerHTML = '<p class="no-content">Chapters coming soon for this subject and class!</p>';
            return;
        }
        
        subjectChapters.forEach((chapter, index) => {
            const chapterCard = document.createElement('div');
            chapterCard.className = 'selection-card chapter-card';
            
            let difficultyColor = '#27ae60';
            if (chapter.difficulty === 'Medium') difficultyColor = '#f39c12';
            if (chapter.difficulty === 'Hard') difficultyColor = '#e74c3c';
            
            chapterCard.innerHTML = `
                <div class="card-icon">
                    <i class="fas fa-book-open"></i>
                </div>
                <h3>Chapter ${index + 1}</h3>
                <h4>${chapter.name}</h4>
                <p>${chapter.description}</p>
                <div class="chapter-meta">
                    <span class="difficulty" style="background-color: ${difficultyColor}">${chapter.difficulty}</span>
                    <span class="time"><i class="fas fa-clock"></i> ${chapter.estimatedTime}</span>
                </div>
            `;
            
            chapterCard.addEventListener('click', () => {
                console.log('Chapter clicked:', chapter.id);
                this.selectChapter(chapter.id);
            });
            
            chapterGrid.appendChild(chapterCard);
        });
    }

    selectChapter(chapterId) {
        currentUser.selectedChapter = chapterId;
        const boardInfo = boards[currentUser.selectedBoard];
        const subjectName = subjects[currentUser.selectedClass].find(s => s.id === currentUser.selectedSubject).name;
        const chapterInfo = chapters[currentUser.selectedSubject][currentUser.selectedClass].find(c => c.id === chapterId);
        
        this.updateBreadcrumb(`${boardInfo.name} > Class ${currentUser.selectedClass} > ${subjectName} > ${chapterInfo.name}`);
        this.showContentScreen();
    }

    // Content screen with tabs
    showContentScreen() {
        this.showScreen('content-screen');
        const chapterInfo = chapters[currentUser.selectedSubject][currentUser.selectedClass].find(c => c.id === currentUser.selectedChapter);
        document.getElementById('content-title').textContent = chapterInfo.name;
        
        // Ensure all tabs are reset first
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Default to MCQ tab and ensure it renders properly
        setTimeout(() => {
            this.switchTab('mcq-tab');
        }, 50); // Small delay to ensure DOM is ready
    }

    switchTab(tabId) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });
        const activeTab = document.getElementById(tabId);
        if (activeTab) {
            activeTab.classList.add('active');
        }

        console.log('Switched to tab:', tabId);

        // Load tab-specific content with a small delay to ensure DOM is ready
        setTimeout(() => {
            switch(tabId) {
                case 'mcq-tab':
                    this.renderMCQSets();
                    break;
                case 'video-tab':
                    this.renderVideoContent();
                    break;
                case 'summary-tab':
                    this.renderSummaryContent();
                    break;
                case 'ai-mcq-tab':
                    this.renderAIMCQContent();
                    break;
            }
        }, 100); // Small delay to ensure proper rendering
    }

    renderMCQSets() {
        // First ensure we're targeting the correct container within the active MCQ tab
        const mcqTab = document.getElementById('mcq-tab');
        if (!mcqTab || !mcqTab.classList.contains('active')) {
            console.log('MCQ tab is not active, ensuring it is activated first');
            this.switchTab('mcq-tab');
        }
        
        // Target the MCQ sets grid within the MCQ tab specifically
        const mcqGrid = document.querySelector('#mcq-tab .mcq-sets-grid');
        if (!mcqGrid) {
            console.error('MCQ sets grid container not found in MCQ tab');
            return;
        }
        
        // Clear any existing content
        mcqGrid.innerHTML = '';

        const chapterQuestions = mcqQuestions[currentUser.selectedChapter];
        if (!chapterQuestions) {
            mcqGrid.innerHTML = '<p class="no-content">MCQ sets coming soon for this chapter!</p>';
            return;
        }

        console.log('Rendering MCQ sets for chapter:', currentUser.selectedChapter);
        console.log('Number of sets:', Object.keys(chapterQuestions).length);

        Object.keys(chapterQuestions).forEach((setId, index) => {
            const setCard = document.createElement('div');
            setCard.className = 'mcq-set-card';
            setCard.innerHTML = `
                <div class="set-header">
                    <h3><i class="fas fa-question-circle"></i> Set ${index + 1}</h3>
                    <span class="question-count">${chapterQuestions[setId].length} Questions</span>
                </div>
                <div class="set-info">
                    <div class="difficulty-mix">
                        <span class="easy">Easy</span>
                        <span class="medium">Medium</span>
                        <span class="hard">Hard</span>
                    </div>
                </div>
                <button class="btn btn-primary start-quiz-btn">
                    <i class="fas fa-play"></i> Start Quiz
                </button>
            `;
            
            setCard.querySelector('.start-quiz-btn').addEventListener('click', () => {
                this.startQuiz(setId);
            });
            
            // Ensure the card is properly appended to the MCQ grid
            mcqGrid.appendChild(setCard);
            console.log('MCQ set card appended:', setId);
        });
        
        console.log('MCQ sets rendering completed');
    }

    renderVideoContent() {
        const videoContainer = document.querySelector('.video-content');
        const chapterVideos = videoContent[currentUser.selectedChapter];
        
        if (!chapterVideos) {
            videoContainer.innerHTML = '<p class="no-content">Video content coming soon for this chapter!</p>';
            return;
        }

        videoContainer.innerHTML = chapterVideos.map(video => `
            <div class="video-card" ${video.url !== '#' ? `onclick="window.open('${video.url}', '_blank')" style="cursor: pointer;"` : ''}>
                <div class="video-thumbnail">
                    <img src="${video.thumbnail}" alt="${video.title}" onerror="this.src='https://via.placeholder.com/300x200/1abc9c/white?text=Video'">
                    <div class="play-overlay">
                        <i class="fas fa-play"></i>
                    </div>
                    <span class="duration">${video.duration}</span>
                </div>
                <div class="video-info">
                    <h3>${video.title}</h3>
                    <p>${video.description}</p>
                    ${video.url !== '#' ? '<p class="video-link"><i class="fas fa-external-link-alt"></i> Click to watch on YouTube</p>' : ''}
                </div>
            </div>
        `).join('');
    }

    renderSummaryContent() {
        const summaryContainer = document.querySelector('.summary-content');
        const chapterSummary = summaryContent[currentUser.selectedChapter];
        
        if (!chapterSummary) {
            summaryContainer.innerHTML = '<p class="no-content">Summary coming soon for this chapter!</p>';
            return;
        }

        summaryContainer.innerHTML = `
            <div class="summary-section">
                <h3><i class="fas fa-lightbulb"></i> Key Points</h3>
                <ul class="key-points">
                    ${chapterSummary.keyPoints.map((point, index) => 
                        `<li data-number="${index + 1}">${point}</li>`
                    ).join('')}
                </ul>
            </div>
            
            <div class="summary-section">
                <h3><i class="fas fa-calculator"></i> Important Formulas</h3>
                <div class="formulas">
                    ${chapterSummary.formulas.map(formula => 
                        `<div class="formula">${formula}</div>`
                    ).join('')}
                </div>
            </div>
            
            <div class="summary-section">
                <h3><i class="fas fa-sticky-note"></i> Important Notes</h3>
                <ul class="important-notes">
                    ${chapterSummary.importantNotes.map((note, index) => 
                        `<li data-number="${index + 1}">${note}</li>`
                    ).join('')}
                </ul>
            </div>
        `;
    }

    renderAIMCQContent() {
        const aiContainer = document.querySelector('.ai-mcq-content');
        aiContainer.innerHTML = `
            <div class="ai-mcq-generator">
                <h3><i class="fas fa-robot"></i> AI-Generated MCQs</h3>
                <p>Generate custom MCQs based on your learning needs</p>
                
                <div class="ai-options">
                    <div class="option-group">
                        <label>Difficulty Level:</label>
                        <select id="ai-difficulty">
                            <option value="easy">Easy</option>
                            <option value="medium">Medium</option>
                            <option value="hard">Hard</option>
                            <option value="mixed">Mixed</option>
                        </select>
                    </div>
                    
                    <div class="option-group">
                        <label>Number of Questions:</label>
                        <select id="ai-question-count">
                            <option value="5">5 Questions</option>
                            <option value="10">10 Questions</option>
                            <option value="15">15 Questions</option>
                        </select>
                    </div>
                    
                    <div class="option-group">
                        <label>Focus Area:</label>
                        <input type="text" id="ai-focus" placeholder="e.g., algebraic operations, problem solving">
                    </div>
                </div>
                
                <button class="btn btn-primary ai-generate-btn">
                    <i class="fas fa-magic"></i> Generate AI MCQs
                </button>
                
                <div class="ai-status" style="display: none;">
                    <i class="fas fa-spinner fa-spin"></i> Generating questions...
                </div>
            </div>
        `;

        document.querySelector('.ai-generate-btn').addEventListener('click', () => {
            this.generateAIMCQs();
        });
    }

    generateAIMCQs() {
        const statusDiv = document.querySelector('.ai-status');
        statusDiv.style.display = 'block';
        
        // Simulate AI generation
        setTimeout(() => {
            statusDiv.style.display = 'none';
            alert('AI MCQ generation feature coming soon! This will create personalized questions based on your preferences.');
        }, 2000);
    }

    // Quiz functionality
    startQuiz(setId) {
        this.currentQuiz = mcqQuestions[currentUser.selectedChapter][setId];
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        
        this.showScreen('quiz-screen');
        this.updateQuizDisplay();
        this.showQuestion();
    }

    showQuestion() {
        const question = this.currentQuiz[this.currentQuestionIndex];
        document.getElementById('question-text').textContent = question.question;
        
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = this.createOptionElement(option, index);
            optionsContainer.appendChild(optionElement);
        });

        this.updateQuizNavigation();
        this.updateProgress();
    }

    createOptionElement(optionText, index) {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.dataset.index = index;
        
        const letter = String.fromCharCode(65 + index);
        optionDiv.innerHTML = `
            <span class="option-letter">${letter}</span>
            <span class="option-text">${optionText}</span>
        `;
        
        optionDiv.addEventListener('click', () => this.selectOption(index));
        
        // Restore previous selection
        if (this.userAnswers[this.currentQuestionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        
        return optionDiv;
    }

    selectOption(selectedIndex) {
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
        });
        
        document.querySelector(`[data-index="${selectedIndex}"]`).classList.add('selected');
        this.userAnswers[this.currentQuestionIndex] = selectedIndex;
        
        document.getElementById('next-btn').disabled = false;
    }

    nextQuestion() {
        if (this.userAnswers[this.currentQuestionIndex] === undefined) {
            alert('Please select an answer before proceeding.');
            return;
        }

        if (this.currentQuestionIndex < this.currentQuiz.length - 1) {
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

    updateQuizNavigation() {
        document.getElementById('prev-btn').disabled = this.currentQuestionIndex === 0;
        document.getElementById('next-btn').disabled = this.userAnswers[this.currentQuestionIndex] === undefined;
        
        const nextBtn = document.getElementById('next-btn');
        if (this.currentQuestionIndex === this.currentQuiz.length - 1) {
            nextBtn.innerHTML = 'Finish Quiz <i class="fas fa-flag-checkered"></i>';
        } else {
            nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
        }
    }

    updateQuizDisplay() {
        document.getElementById('current-question').textContent = this.currentQuestionIndex + 1;
        document.getElementById('total-questions').textContent = this.currentQuiz.length;
        document.getElementById('current-score').textContent = this.score;
    }

    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.currentQuiz.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
        this.updateQuizDisplay();
    }

    finishQuiz() {
        this.calculateScore();
        this.showResults();
    }

    calculateScore() {
        this.score = 0;
        this.currentQuiz.forEach((question, index) => {
            if (this.userAnswers[index] === question.correctAnswer) {
                this.score++;
            }
        });
    }

    showResults() {
        this.showScreen('results-screen');
        
        const percentage = Math.round((this.score / this.currentQuiz.length) * 100);
        const incorrectAnswers = this.currentQuiz.length - this.score;
        
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('final-total').textContent = this.currentQuiz.length;
        document.getElementById('score-percentage').textContent = `${percentage}%`;
        document.getElementById('correct-count').textContent = this.score;
        document.getElementById('incorrect-count').textContent = incorrectAnswers;
        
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
        
        document.getElementById('performance-message').textContent = message;
    }

    showReview() {
        this.showScreen('review-screen');
        this.generateReview();
    }

    generateReview() {
        const reviewContainer = document.getElementById('review-content');
        reviewContainer.innerHTML = '';
        
        this.currentQuiz.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            const correctAnswer = question.correctAnswer;
            const isCorrect = userAnswer === correctAnswer;
            
            const reviewDiv = document.createElement('div');
            reviewDiv.className = 'review-question';
            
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
            
            reviewContainer.appendChild(reviewDiv);
        });
    }

    restartQuiz() {
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.showQuestion();
        this.showScreen('quiz-screen');
    }

    exitQuiz() {
        if (confirm('Are you sure you want to exit the quiz? Your progress will be lost.')) {
            this.showContentScreen();
        }
    }

    // Utility functions
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
        this.currentScreen = screenId;
        this.updateNavigationButtons();
    }

    addNavigationButtons() {
        // Add navigation buttons to each screen (except login)
        const screens = ['board-screen', 'class-screen', 'subject-screen', 'chapter-screen', 'content-screen'];
        
        screens.forEach(screenId => {
            const screen = document.getElementById(screenId);
            if (screen && !screen.querySelector('.navigation-buttons')) {
                const navButtons = document.createElement('div');
                navButtons.className = 'navigation-buttons';
                navButtons.innerHTML = `
                    <button class="nav-btn back-btn" data-action="back">
                        <i class="fas fa-arrow-left"></i> Back
                    </button>
                    <button class="nav-btn home-btn" data-action="home">
                        <i class="fas fa-home"></i> Home
                    </button>
                    <button class="nav-btn logout-btn" data-action="logout">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </button>
                `;
                
                // Insert navigation buttons at the top of the screen
                screen.appendChild(navButtons);
                
                // Add event listeners
                navButtons.querySelector('.back-btn').addEventListener('click', () => {
                    this.goBack();
                });
                navButtons.querySelector('.home-btn').addEventListener('click', () => {
                    this.goHome();
                });
                navButtons.querySelector('.logout-btn').addEventListener('click', () => {
                    this.logout();
                });
            }
        });
    }

    updateNavigationButtons() {
        // Update back button visibility based on current screen
        const backButtons = document.querySelectorAll('.back-btn');
        backButtons.forEach(btn => {
            if (this.currentScreen === 'board-screen') {
                btn.style.display = 'none';
            } else {
                btn.style.display = 'flex';
            }
        });
    }

    goBack() {
        switch(this.currentScreen) {
            case 'class-screen':
                this.showBoardSelection();
                break;
            case 'subject-screen':
                this.showClassSelection();
                break;
            case 'chapter-screen':
                this.showSubjectSelection();
                break;
            case 'content-screen':
                this.showChapterSelection();
                break;
            default:
                this.showBoardSelection();
        }
    }

    goHome() {
        this.showBoardSelection();
        this.updateBreadcrumb('Select Board');
    }

    updateBreadcrumb(path) {
        document.getElementById('breadcrumb-path').textContent = path;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new EduMCQApp();
});