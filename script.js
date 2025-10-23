// Study Buddy Application - JavaScript Functionality
class StudyBuddyApp {
    constructor() {
        this.users = [];
        this.currentUser = null;
        this.matches = [];
        this.init();
    }

    init() {
        this.loadUsers();
        this.setupEventListeners();
        this.displayMatches();
    }

    setupEventListeners() {
        // Get Started button
        const getStartedBtn = document.querySelector('.btn-info');
        if (getStartedBtn && !window.location.pathname.includes('matching.html')) {
            getStartedBtn.addEventListener('click', () => {
                window.location.href = 'matching.html';
            });
        }

        // Form submission
        const submitBtn = document.querySelector('button[type="submit"], .btn-info');
        if (submitBtn && window.location.pathname.includes('matching.html')) {
            submitBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleRegistration();
            });
        }
    }

    handleRegistration() {
        const formData = {
            firstName: document.getElementById('First-name')?.value,
            lastName: document.getElementById('Last-name')?.value,
            course: document.querySelector('select')?.value,
            educationLevel: document.querySelectorAll('select')[1]?.value,
            learningStyle: document.querySelectorAll('select')[2]?.value,
            availability: document.querySelectorAll('select')[3]?.value,
            studyGoals: document.querySelectorAll('select')[4]?.value
        };

        if (this.validateForm(formData)) {
            this.saveUser(formData);
            alert('Registration successful! Finding your study buddies...');
            this.findMatches(formData);
        }
    }

    validateForm(data) {
        const required = ['firstName', 'lastName', 'course'];
        return required.every(field => data[field] && data[field] !== 'Select...');
    }

    saveUser(userData) {
        const user = {
            id: Date.now(),
            ...userData,
            registeredAt: new Date().toISOString()
        };
        
        this.users.push(user);
        this.currentUser = user;
        localStorage.setItem('studyBuddyUsers', JSON.stringify(this.users));
    }

    loadUsers() {
        const saved = localStorage.getItem('studyBuddyUsers');
        if (saved) {
            this.users = JSON.parse(saved);
        }
    }

    findMatches(userData) {
        this.matches = this.users.filter(user => 
            user.id !== userData.id &&
            (user.course === userData.course || 
             user.learningStyle === userData.learningStyle ||
             user.availability === userData.availability)
        );
        
        this.displayMatches();
    }

    displayMatches() {
        const matchesContainer = document.querySelector('.matches-container');
        if (!matchesContainer) return;

        matchesContainer.innerHTML = '';
        
        this.matches.forEach(match => {
            const matchCard = document.createElement('div');
            matchCard.className = 'card mb-3';
            matchCard.innerHTML = `
                <div class="card-body">
                    <h5 class="card-title">${match.firstName} ${match.lastName}</h5>
                    <p class="card-text">Course: ${match.course}</p>
                    <p class="card-text">Learning Style: ${match.learningStyle}</p>
                    <p class="card-text">Availability: ${match.availability}</p>
                    <button class="btn btn-primary" onclick="app.startChat('${match.id}')">Start Chat</button>
                </div>
            `;
            matchesContainer.appendChild(matchCard);
        });
    }

    startChat(userId) {
        const user = this.users.find(u => u.id == userId);
        if (user) {
            // Redirect to chat with user info
            localStorage.setItem('chatWith', JSON.stringify(user));
            window.location.href = 'chat.html';
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new StudyBuddyApp();
});

// Chat functionality
class ChatApp {
    constructor() {
        this.messages = [];
        this.currentChat = null;
        this.init();
    }

    init() {
        const chatUser = localStorage.getItem('chatWith');
        if (chatUser) {
            this.currentChat = JSON.parse(chatUser);
            this.displayChat();
        }
        this.setupChatListeners();
    }

    setupChatListeners() {
        const sendBtn = document.getElementById('sendBtn');
        const messageInput = document.getElementById('messageInput');
        
        if (sendBtn && messageInput) {
            sendBtn.addEventListener('click', () => this.sendMessage());
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.sendMessage();
            });
        }
    }

    sendMessage() {
        const messageInput = document.getElementById('messageInput');
        const message = messageInput.value.trim();
        
        if (message) {
            const newMessage = {
                id: Date.now(),
                text: message,
                sender: 'You',
                timestamp: new Date().toLocaleTimeString()
            };
            
            this.messages.push(newMessage);
            this.displayMessage(newMessage);
            messageInput.value = '';
            
            // Simulate response
            setTimeout(() => this.simulateResponse(), 1000);
        }
    }

    displayMessage(message) {
        const chatContainer = document.getElementById('chatContainer');
        if (!chatContainer) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${message.sender === 'You' ? 'sent' : 'received'}`;
        messageDiv.innerHTML = `
            <div class="message-content">
                <strong>${message.sender}:</strong> ${message.text}
                <small class="timestamp">${message.timestamp}</small>
            </div>
        `;
        
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    simulateResponse() {
        const responses = [
            "That's a great question! Let me help you with that.",
            "I understand. Let's work through this together.",
            "I have the same issue. Maybe we can study this topic together?",
            "Perfect! I'm available for a study session this week.",
            "I found some helpful resources. I'll share them with you."
        ];
        
        const response = responses[Math.floor(Math.random() * responses.length)];
        const botMessage = {
            id: Date.now(),
            text: response,
            sender: this.currentChat ? this.currentChat.firstName : 'Study Buddy',
            timestamp: new Date().toLocaleTimeString()
        };
        
        this.messages.push(botMessage);
        this.displayMessage(botMessage);
    }

    displayChat() {
        const chatHeader = document.getElementById('chatHeader');
        if (chatHeader && this.currentChat) {
            chatHeader.textContent = `Chat with ${this.currentChat.firstName} ${this.currentChat.lastName}`;
        }
    }
}

// Initialize chat if on chat page
if (window.location.pathname.includes('chat.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        new ChatApp();
    });
}
