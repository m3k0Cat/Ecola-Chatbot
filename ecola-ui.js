/**
 * ECOLA UI CONTROLLER
 * Handles all user interface interactions and updates
 */

// DOM Elements
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const thinkingIndicator = document.getElementById('thinkingIndicator');
const messageCount = document.getElementById('messageCount');
const patternCount = document.getElementById('patternCount');
const confidence = document.getElementById('confidence');
const contextDepth = document.getElementById('contextDepth');
const contextList = document.getElementById('contextList');
const entityList = document.getElementById('entityList');
const initTime = document.getElementById('initTime');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTime.textContent = getCurrentTime();
    userInput.focus();
    
    // Auto-resize textarea
    userInput.addEventListener('input', () => {
        userInput.style.height = 'auto';
        userInput.style.height = (userInput.scrollHeight) + 'px';
    });
});

/**
 * Send message
 */
async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // Disable input
    userInput.disabled = true;
    sendBtn.disabled = true;

    // Add user message
    addMessage(message, 'user');
    userInput.value = '';
    userInput.style.height = 'auto';

    // Show thinking
    showThinking();

    // Get AI response
    try {
        const response = await ecolaAI.process(message);
        
        // Hide thinking
        hideThinking();

        // Add bot message
        setTimeout(() => {
            addMessage(response.text, 'bot');
            updateStats();
            updateContext();
        }, 500 + Math.random() * 500); // Simulate thinking time

    } catch (error) {
        hideThinking();
        addMessage("Sorry, I encountered an error processing that. Can you try rephrasing?", 'bot');
        console.error('AI Error:', error);
    }

    // Re-enable input
    userInput.disabled = false;
    sendBtn.disabled = false;
    userInput.focus();
}

/**
 * Add message to chat
 */
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    const header = document.createElement('div');
    header.className = 'message-header';

    const avatar = document.createElement('div');
    avatar.className = `message-avatar ${sender}-avatar`;
    avatar.textContent = sender === 'user' ? '👤' : '🌿';

    const name = document.createElement('span');
    name.className = 'message-name';
    name.textContent = sender === 'user' ? 'You' : 'Ecola';

    const time = document.createElement('span');
    time.className = 'message-time';
    time.textContent = getCurrentTime();

    header.appendChild(avatar);
    header.appendChild(name);
    header.appendChild(time);

    const content = document.createElement('div');
    content.className = 'message-content';
    content.textContent = text;

    messageDiv.appendChild(header);
    messageDiv.appendChild(content);

    chatMessages.insertBefore(messageDiv, thinkingIndicator);
    scrollToBottom();
}

/**
 * Show thinking indicator
 */
function showThinking() {
    thinkingIndicator.classList.add('active');
    scrollToBottom();
}

/**
 * Hide thinking indicator
 */
function hideThinking() {
    thinkingIndicator.classList.remove('active');
}

/**
 * Update statistics
 */
function updateStats() {
    const stats = ecolaAI.getStats();
    
    messageCount.textContent = stats.messagesProcessed;
    patternCount.textContent = stats.patternsMatched;
    contextDepth.textContent = stats.contextDepth;
    
    const conf = Math.floor(85 + Math.random() * 15);
    confidence.textContent = `${conf}%`;
}

/**
 * Update context display
 */
function updateContext() {
    const context = ecolaAI.getContextSummary();

    // Update topics
    if (context.topics.length > 0) {
        contextList.innerHTML = context.topics
            .map(topic => `<div class="context-item">📌 ${topic}</div>`)
            .join('');
    } else {
        contextList.innerHTML = '<div class="context-item">No topics yet</div>';
    }

    // Update entities
    const entityKeys = Object.keys(context.entities);
    if (entityKeys.length > 0) {
        entityList.innerHTML = entityKeys
            .map(key => `<div class="context-item">🔍 ${key}: ${context.entities[key]}</div>`)
            .join('');
    } else {
        entityList.innerHTML = '<div class="context-item">None detected</div>';
    }
}

/**
 * Scroll to bottom of chat
 */
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

/**
 * Handle key press
 */
function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

/**
 * Use suggestion
 */
function useSuggestion(text) {
    userInput.value = text;
    userInput.focus();
    sendMessage();
}

/**
 * Get current time
 */
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit'
    });
}

/**
 * Clear conversation
 */
function clearConversation() {
    const messages = chatMessages.querySelectorAll('.message:not(.bot-message:first-child)');
    messages.forEach(msg => msg.remove());
    ecolaAI.reset();
    updateStats();
    updateContext();
}

/**
 * Export conversation
 */
function exportConversation() {
    const messages = ecolaAI.context.conversationHistory;
    const data = JSON.stringify(messages, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ecola-conversation-${Date.now()}.json`;
    a.click();
}