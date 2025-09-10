// Simulated AI responses
const aiResponses = {
    'stress': "It's completely normal to feel stressed. Would you like to try a quick breathing exercise?",
    'anxious': "I understand anxiety can be overwhelming. Let's focus on your breathing for a moment.",
    'sad': "I'm here for you. Sometimes talking about it helps. Would you like to share more?",
    'happy': "That's wonderful to hear! 😊 Would you like to log this mood to track what's working well?",
    'default': "Thank you for sharing. How has that been affecting your day?"
};

function sendMessage() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.toLowerCase();
    
    if (message.trim() === '') return;

    // Add user message to chat
    addMessage(message, 'user');
    userInput.value = '';

    // Simulate AI thinking
    setTimeout(() => {
        let response = aiResponses.default;
        
        // Check for keywords
        if (message.includes('stress') || message.includes('overwhelm')) {
            response = aiResponses.stress;
        } else if (message.includes('anxious') || message.includes('nervous')) {
            response = aiResponses.anxious;
        } else if (message.includes('sad') || message.includes('depress')) {
            response = aiResponses.sad;
        } else if (message.includes('happy') || message.includes('good')) {
            response = aiResponses.happy;
        }

        addMessage(response, 'ai');
    }, 1000);
}

function addMessage(text, sender) {
    const chatContainer = document.getElementById('chatContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.textContent = text;
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function startBreathingExercise() {
    const chatContainer = document.getElementById('chatContainer');
    chatContainer.innerHTML = `
        <div class="breathing-animation">
            <h3>🌬️ Breathing Exercise</h3>
            <p>Breathe in for 4 seconds...</p>
            <p>Hold for 4 seconds...</p>
            <p>Breathe out for 6 seconds...</p>
            <p>Repeat 5 times</p>
            <button onclick="location.reload()">← Back to Chat</button>
        </div>
    `;
}

function logMood() {
    const mood = prompt('On a scale of 1-5, how are you feeling? (1=😢, 5=😊)');
    if (mood) {
        addMessage(`User logged mood: ${mood}/5`, 'ai');
        addMessage('Thank you for logging your mood. Tracking helps us understand patterns!', 'ai');
    }
}

// Allow sending message with Enter key
document.getElementById('userInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});