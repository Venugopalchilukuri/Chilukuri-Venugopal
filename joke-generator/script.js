// Joke Generator Application

const jokeDisplay = document.getElementById('joke');
const jokeTypeDisplay = document.getElementById('joke-type');
const newJokeBtn = document.getElementById('newJokeBtn');
const copyBtn = document.getElementById('copyBtn');
const categorySelect = document.getElementById('categorySelect');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const jokeCountSpan = document.getElementById('jokeCount');

let jokeCount = 0;
let currentJoke = '';

// API Configuration
const JOKE_API_URL = 'https://official-joke-api.appspot.com';

// Event Listeners
newJokeBtn.addEventListener('click', fetchJoke);
copyBtn.addEventListener('click', copyToClipboard);
categorySelect.addEventListener('change', fetchJoke);

// Fetch Joke from API
async function fetchJoke() {
    const category = categorySelect.value;
    const endpoint = category === 'any' 
        ? `${JOKE_API_URL}/random_joke`
        : `${JOKE_API_URL}/jokes/${category}/random`;

    showLoading(true);
    hideError();

    try {
        const response = await fetch(endpoint);
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        displayJoke(data);
        jokeCount++;
        updateJokeCount();
    } catch (error) {
        console.error('Error fetching joke:', error);
        showError(`Failed to load joke: ${error.message}`);
    } finally {
        showLoading(false);
    }
}

// Display Joke
function displayJoke(jokeData) {
    if (jokeData.type === 'twopart') {
        // Two-part joke (setup and delivery)
        currentJoke = `${jokeData.setup}\n\n${jokeData.delivery}`;
        jokeDisplay.textContent = currentJoke;
    } else {
        // Single-part joke
        currentJoke = jokeData.joke;
        jokeDisplay.textContent = currentJoke;
    }

    // Display joke type
    const typeText = jokeData.type === 'twopart' ? 'Setup & Delivery' : 'Single Joke';
    jokeTypeDisplay.textContent = `Type: ${typeText} | Category: ${jokeData.category || 'General'}`;

    // Animate joke appearance
    jokeDisplay.style.animation = 'none';
    setTimeout(() => {
        jokeDisplay.style.animation = 'slideIn 0.5s ease-out';
    }, 10);
}

// Copy Joke to Clipboard
function copyToClipboard() {
    if (!currentJoke) {
        showError('No joke to copy!');
        return;
    }

    navigator.clipboard.writeText(currentJoke).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        copyBtn.style.background = '#4CAF50';
        copyBtn.style.color = 'white';

        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '';
            copyBtn.style.color = '';
        }, 2000);
    }).catch(() => {
        showError('Failed to copy joke!');
    });
}

// Show Loading State
function showLoading(show) {
    if (show) {
        loadingDiv.classList.remove('hidden');
        newJokeBtn.disabled = true;
        newJokeBtn.style.opacity = '0.6';
    } else {
        loadingDiv.classList.add('hidden');
        newJokeBtn.disabled = false;
        newJokeBtn.style.opacity = '1';
    }
}

// Show Error Message
function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

// Hide Error Message
function hideError() {
    errorDiv.classList.add('hidden');
    errorDiv.textContent = '';
}

// Update Joke Counter
function updateJokeCount() {
    jokeCountSpan.textContent = jokeCount;
}

// Load initial joke on page load
window.addEventListener('DOMContentLoaded', () => {
    fetchJoke();
});