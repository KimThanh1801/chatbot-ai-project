const chatForm = document.getElementById('chat-form');
const messageInput = document.getElementById('message-input');
const chatMessages = document.getElementById('chat-messages');
const chatWindow = document.getElementById('chat-window');

const api_url = 'http://localhost:3000/api/chat';

// Function to add a message to the chat window
function addMessage(message, sender) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', `${sender}-message`);
    
    const p = document.createElement('p');
    p.innerText = message;
    messageElement.appendChild(p);
    
    chatMessages.appendChild(messageElement);
    chatWindow.scrollTop = chatWindow.scrollHeight; // Auto-scroll to the latest message
}

// Handle form submission
chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const message = messageInput.value.trim();
    if (!message) {
        return;
    }

    // Display user message
    addMessage(message, 'user');
    messageInput.value = '';

    // Send message to backend and get response
    try {
        const response = await fetch(api_url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: message })
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        const botReply = data.reply;

        // Display bot message
        addMessage(botReply, 'bot');

    } catch (error) {
        console.error('Error fetching from API:', error);
        addMessage('Xin lỗi, đã có lỗi xảy ra với máy chủ.', 'bot');
    }
});
