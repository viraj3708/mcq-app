// Educational Platform Data Structure

// User data storage
let currentUser = {
    name: '',
    email: '',
    selectedBoard: '',
    selectedClass: '',
    selectedSubject: '',
    selectedChapter: '',
    progress: {}
};

// Educational boards data
const boards = {
    cbse: {
        name: 'CBSE',
        fullName: 'Central Board of Secondary Education',
        description: 'National curriculum with standardized syllabus',
        classes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    },
    state: {
        name: 'State Board',
        fullName: 'State Board Education',
        description: 'State-specific curriculum and regional focus',
        classes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    }
};

// Subjects data for each class
const subjects = {
    3: [
        { id: 'english', name: 'English', icon: 'fas fa-language', color: '#3498db' },
        { id: 'math', name: 'Mathematics', icon: 'fas fa-calculator', color: '#e74c3c' },
        { id: 'hindi', name: 'Hindi', icon: 'fas fa-font', color: '#f39c12' },
        { id: 'evs', name: 'Environmental Studies', icon: 'fas fa-leaf', color: '#27ae60' },
        { id: 'science', name: 'Science', icon: 'fas fa-flask', color: '#9b59b6' },
        { id: 'social', name: 'Social Science', icon: 'fas fa-globe', color: '#1abc9c' }
    ],
    10: [
        { id: 'english', name: 'English', icon: 'fas fa-language', color: '#3498db' },
        { id: 'math', name: 'Mathematics', icon: 'fas fa-calculator', color: '#e74c3c' },
        { id: 'science', name: 'Science', icon: 'fas fa-flask', color: '#9b59b6' },
        { id: 'social', name: 'Social Science', icon: 'fas fa-globe', color: '#1abc9c' },
        { id: 'hindi', name: 'Hindi', icon: 'fas fa-font', color: '#f39c12' }
    ]
};

// Sample chapters for each subject
const chapters = {
    'math': {
        10: [
            {
                id: 'real-numbers',
                name: 'Real Numbers',
                description: 'Introduction to real numbers, rational and irrational numbers',
                difficulty: 'Easy',
                estimatedTime: '45 mins'
            },
            {
                id: 'polynomials',
                name: 'Polynomials',
                description: 'Algebraic expressions, degree of polynomials, zeros of polynomials',
                difficulty: 'Medium',
                estimatedTime: '60 mins'
            }
        ]
    },
    'social': {
        3: [
            {
                id: 'solar-system',
                name: 'Our Solar System',
                description: 'Learn about planets, sun, moon and our place in the solar system',
                difficulty: 'Easy',
                estimatedTime: '30 mins'
            }
        ]
    }
};

// Sample MCQ questions
const mcqQuestions = {
    'real-numbers': {
        set1: [
            {
                id: 1,
                question: 'Which of the following is a rational number?',
                options: ['√2', '√3', '22/7', '√5'],
                correctAnswer: 2,
                explanation: '22/7 is a ratio of two integers, making it a rational number.',
                difficulty: 'Easy'
            },
            {
                id: 2,
                question: 'The decimal expansion of a rational number is:',
                options: ['Always terminating', 'Always non-terminating', 'Either terminating or non-terminating repeating', 'Always irrational'],
                correctAnswer: 2,
                explanation: 'Rational numbers have decimal expansions that either terminate or repeat.',
                difficulty: 'Medium'
            },
            {
                id: 3,
                question: 'HCF of 96 and 404 is:',
                options: ['4', '8', '12', '2'],
                correctAnswer: 0,
                explanation: 'Using Euclidean algorithm: HCF(96, 404) = 4',
                difficulty: 'Medium'
            },
            {
                id: 4,
                question: 'Which of the following is irrational?',
                options: ['0.333...', '0.142857142857...', '0.101001000100001...', '0.25'],
                correctAnswer: 2,
                explanation: '0.101001000100001... is non-terminating and non-repeating.',
                difficulty: 'Hard'
            },
            {
                id: 5,
                question: 'The number 0.142857142857... can be expressed as:',
                options: ['1/7', '1/8', '1/6', '1/9'],
                correctAnswer: 0,
                explanation: '1/7 = 0.142857142857... (repeating)',
                difficulty: 'Medium'
            }
        ],
        set2: [
            {
                id: 6,
                question: 'If √2 = 1.414, then √8 equals:',
                options: ['2.828', '4.242', '5.656', '1.414'],
                correctAnswer: 0,
                explanation: '√8 = √(4×2) = 2√2 = 2 × 1.414 = 2.828',
                difficulty: 'Medium'
            },
            {
                id: 7,
                question: 'The LCM of smallest two digit composite number and smallest composite number is:',
                options: ['12', '20', '40', '60'],
                correctAnswer: 1,
                explanation: 'Smallest composite number is 4, smallest two-digit composite is 10. LCM(4,10) = 20',
                difficulty: 'Hard'
            },
            {
                id: 8,
                question: 'Euclid division lemma states that for positive integers a and b, there exist unique integers q and r such that:',
                options: ['a = bq + r, where 0 ≤ r < b', 'a = bq + r, where 0 < r ≤ b', 'a = bq + r, where r < 0', 'a = bq + r, where r > b'],
                correctAnswer: 0,
                explanation: 'Euclid division lemma: a = bq + r, where 0 ≤ r < b',
                difficulty: 'Easy'
            },
            {
                id: 9,
                question: 'The product of a rational and an irrational number is:',
                options: ['Always rational', 'Always irrational', 'May be rational or irrational', 'Always zero'],
                correctAnswer: 2,
                explanation: 'If rational number is 0, product is 0 (rational). Otherwise, product is irrational.',
                difficulty: 'Hard'
            },
            {
                id: 10,
                question: 'If HCF(a,b) = 12 and LCM(a,b) = 72, and a = 24, then b equals:',
                options: ['36', '48', '60', '72'],
                correctAnswer: 0,
                explanation: 'Using formula: a × b = HCF × LCM. So 24 × b = 12 × 72, b = 36',
                difficulty: 'Hard'
            }
        ]
    },
    'solar-system': {
        set1: [
            {
                id: 1,
                question: 'Which is the biggest object in our Solar System?',
                options: ['Earth', 'Sun', 'Moon', 'Mars'],
                correctAnswer: 1,
                explanation: 'The Sun is the biggest object in our Solar System. It is a star that gives us light and heat.',
                difficulty: 'Easy'
            },
            {
                id: 2,
                question: 'How many planets are there in our Solar System?',
                options: ['5', '7', '8', '9'],
                correctAnswer: 2,
                explanation: 'There are 8 planets in our Solar System: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.',
                difficulty: 'Easy'
            },
            {
                id: 3,
                question: 'Which planet is called the "Red Planet"?',
                options: ['Venus', 'Jupiter', 'Mars', 'Earth'],
                correctAnswer: 2,
                explanation: 'Mars is called the "Red Planet" because it looks red due to iron oxide (rust) on its surface.',
                difficulty: 'Easy'
            },
            {
                id: 4,
                question: 'Which planet do we live on?',
                options: ['Mercury', 'Earth', 'Saturn', 'Neptune'],
                correctAnswer: 1,
                explanation: 'We live on Earth, which is the third planet from the Sun and the only planet known to have life.',
                difficulty: 'Easy'
            },
            {
                id: 5,
                question: 'Which planet is closest to the Sun?',
                options: ['Mercury', 'Earth', 'Venus', 'Mars'],
                correctAnswer: 0,
                explanation: 'Mercury is the closest planet to the Sun. It is very hot during the day and very cold at night.',
                difficulty: 'Easy'
            }
        ],
        set2: [
            {
                id: 6,
                question: 'Which planet is the largest in our Solar System?',
                options: ['Earth', 'Jupiter', 'Saturn', 'Uranus'],
                correctAnswer: 1,
                explanation: 'Jupiter is the largest planet in our Solar System. It is so big that all other planets could fit inside it!',
                difficulty: 'Easy'
            },
            {
                id: 7,
                question: 'What is the shape of the Earth?',
                options: ['Square', 'Round (like a ball)', 'Triangle', 'Flat'],
                correctAnswer: 1,
                explanation: 'The Earth is round like a ball. This shape is called a sphere.',
                difficulty: 'Easy'
            },
            {
                id: 8,
                question: 'Which planet is also called the "Blue Planet"?',
                options: ['Earth', 'Venus', 'Mars', 'Jupiter'],
                correctAnswer: 0,
                explanation: 'Earth is called the "Blue Planet" because most of its surface is covered with water, which looks blue from space.',
                difficulty: 'Easy'
            },
            {
                id: 9,
                question: 'Which planet has beautiful rings around it?',
                options: ['Venus', 'Saturn', 'Uranus', 'Neptune'],
                correctAnswer: 1,
                explanation: 'Saturn has beautiful rings around it made of ice and rock particles. These rings make Saturn very special!',
                difficulty: 'Easy'
            },
            {
                id: 10,
                question: 'Which is the only natural satellite of Earth?',
                options: ['Sun', 'Moon', 'Star', 'Mars'],
                correctAnswer: 1,
                explanation: 'The Moon is Earth\'s only natural satellite. It orbits around Earth and we can see it in the sky.',
                difficulty: 'Easy'
            }
        ]
    }
};

// Video content
const videoContent = {
    'real-numbers': [
        {
            title: 'Introduction to Real Numbers',
            duration: '15:30',
            thumbnail: 'https://via.placeholder.com/300x200/3498db/white?text=Real+Numbers',
            description: 'Learn about rational and irrational numbers with examples',
            url: '#'
        },
        {
            title: 'Euclid Division Algorithm',
            duration: '12:45',
            thumbnail: 'https://via.placeholder.com/300x200/e74c3c/white?text=Euclid+Algorithm',
            description: 'Step-by-step explanation of finding HCF using Euclid method',
            url: '#'
        }
    ],
    'solar-system': [
        {
            title: 'Our Solar System - Complete Overview',
            duration: '11:23',
            thumbnail: 'https://i.ytimg.com/vi/zoT7GnHB28Q/maxresdefault.jpg',
            description: 'Complete educational video about our Solar System for Class 3 students',
            url: 'https://youtu.be/zoT7GnHB28Q?si=hsAHrlPxGzYqWaoj'
        },
        {
            title: 'Solar System Educational Video for Kids',
            duration: '8:15',
            thumbnail: 'https://i.ytimg.com/vi/pVEfjmg1dSQ/maxresdefault.jpg',
            description: 'Fun and interactive Solar System learning video perfect for young learners',
            url: 'https://youtu.be/pVEfjmg1dSQ?si=vRmkhmCwk-9Hlavg'
        },
        {
            title: 'The Eight Planets',
            duration: '10:30',
            thumbnail: 'https://via.placeholder.com/300x200/e67e22/white?text=8+Planets',
            description: 'Learn about all 8 planets in our Solar System',
            url: '#'
        }
    ]
};

// Chapter summaries
const summaryContent = {
    'real-numbers': {
        keyPoints: [
            'Real numbers include both rational and irrational numbers',
            'Rational numbers can be expressed as p/q where p, q are integers and q ≠ 0',
            'Irrational numbers cannot be expressed as fractions',
            'Euclid division algorithm helps find HCF of two positive integers',
            'Decimal expansion of rational numbers is either terminating or non-terminating repeating'
        ],
        formulas: [
            'Euclid Division Lemma: a = bq + r, where 0 ≤ r < b',
            'For positive integers a and b: a × b = HCF(a,b) × LCM(a,b)',
            'If p is a prime and p divides a², then p divides a'
        ],
        importantNotes: [
            'Every integer is a rational number but not every rational number is an integer',
            'The sum, difference, and product of two rational numbers is always rational',
            'The sum or difference of a rational and irrational number is always irrational'
        ]
    },
    'solar-system': {
        keyPoints: [
            'The Solar System has the Sun at the center and 8 planets orbiting around it',
            'The Sun is the biggest object in our Solar System and gives us light and heat',
            'Earth is the only planet known to have life',
            'The Moon is Earth\'s only natural satellite',
            'Each planet has special features that make it unique'
        ],
        formulas: [
            'Order of planets from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune',
            'Earth is the 3rd planet from the Sun',
            'Jupiter is the largest planet, Mercury is the smallest'
        ],
        importantNotes: [
            'Mars is called the Red Planet because of its reddish color',
            'Earth is called the Blue Planet because of its water',
            'Saturn has beautiful rings made of ice and rock',
            'The Moon changes its shape as we see it from Earth (phases of the Moon)'
        ]
    }
};