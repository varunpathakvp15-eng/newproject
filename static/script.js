document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('analyzer-form');
    const resultsCard = document.getElementById('results-card');

    // UI Elements for results
    const resMileage = document.getElementById('res-mileage');
    const resScore = document.getElementById('res-score');
    const resCategory = document.getElementById('res-category');
    const resSuggestions = document.getElementById('res-suggestions');
    const scoreBox = document.querySelector('.score-box');

    // Chart initialization
    const ctx = document.getElementById('mileageChart').getContext('2d');

    // Define chart configuration
    const mileageData = [];
    const labels = [];
    let tripCounter = 1;

    // Set default styling for Chart.js
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";

    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Mileage (km/l)',
                data: mileageData,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                borderWidth: 2,
                pointBackgroundColor: '#1e293b',
                pointBorderColor: '#3b82f6',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    titleColor: '#f8fafc',
                    bodyColor: '#f8fafc',
                    borderColor: '#334155',
                    borderWidth: 1,
                    padding: 10,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(51, 65, 85, 0.5)',
                        drawBorder: false
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get button to show loading state
        const submitBtn = form.querySelector('.submit-btn');
        const btnText = submitBtn.querySelector('span');
        const originalText = btnText.innerText;
        btnText.innerText = 'Analyzing...';
        submitBtn.disabled = true;

        // Gather data
        const data = {
            distance: parseFloat(document.getElementById('distance').value),
            fuel: parseFloat(document.getElementById('fuel').value),
            speed: parseFloat(document.getElementById('speed').value),
            traffic: document.getElementById('traffic').value
        };

        try {
            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (!response.ok) {
                alert(result.error || 'An error occurred during analysis.');
                return;
            }

            // Show results section if hidden
            if (resultsCard.style.display === 'none') {
                resultsCard.style.display = 'block';
                // Add a small delay for smooth animation
                setTimeout(() => {
                    resultsCard.style.opacity = '1';
                    resultsCard.style.transform = 'translateY(0)';
                }, 10);
            }

            // Update UI with results
            animateValue(resMileage, parseFloat(resMileage.innerText), result.mileage, 1000);
            animateValue(resScore, parseInt(resScore.innerText), result.score, 1000);

            resCategory.innerText = result.category;

            // Apply specific styling based on category/score
            updateScoreStyling(result.score);

            // Update suggestions list
            resSuggestions.innerHTML = '';
            result.suggestions.forEach(suggestion => {
                const li = document.createElement('li');
                li.innerText = suggestion;
                resSuggestions.appendChild(li);
            });

            // Update Chart
            updateChart(result.mileage);

        } catch (error) {
            console.error('Error:', error);
            alert('Failed to connect to the server.');
        } finally {
            // Restore button state
            btnText.innerText = originalText;
            submitBtn.disabled = false;
        }
    });

    // Helper function to animate numbers
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Ease out quad
            const easeProgress = progress * (2 - progress);
            const current = start + easeProgress * (end - start);

            // Format depending on if it's an integer or float
            obj.innerHTML = Number.isInteger(end) ? Math.floor(current) : current.toFixed(2);

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end; // Ensure exact end value
            }
        };
        window.requestAnimationFrame(step);
    }

    // Helper function to update color coding based on score
    function updateScoreStyling(score) {
        // Remove existing color classes
        resCategory.className = 'score-category';
        scoreBox.className = 'metric-box score-box';
        resScore.parentElement.className = 'metric-value';

        if (score >= 80) {
            resCategory.classList.add('text-success', 'bg-success-light');
            scoreBox.classList.add('border-success');
            resScore.classList.add('text-success');
        } else if (score >= 50) {
            resCategory.classList.add('text-warning', 'bg-warning-light');
            scoreBox.classList.add('border-warning');
            resScore.classList.add('text-warning');
        } else {
            resCategory.classList.add('text-danger', 'bg-danger-light');
            scoreBox.classList.add('border-danger');
            resScore.classList.add('text-danger');
        }
    }

    // Helper function to update the chart with new data
    function updateChart(newMileage) {
        labels.push(`Trip ${tripCounter}`);
        mileageData.push(newMileage);

        // Keep only the last 10 trips to maintain a clean chart
        if (labels.length > 10) {
            labels.shift();
            mileageData.shift();
        }

        chart.update();
        tripCounter++;
    }

    // --- Chatbot Logic ---
    const chatWidgetBtn = document.getElementById('chat-widget-button');
    const chatPanel = document.getElementById('chat-panel');
    const closeChatBtn = document.getElementById('close-chat');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    // Toggle chat panel
    chatWidgetBtn.addEventListener('click', () => {
        chatPanel.classList.add('active');
        chatInput.focus();
    });

    closeChatBtn.addEventListener('click', () => {
        chatPanel.classList.remove('active');
    });

    // Handle form submission
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const userText = chatInput.value.trim();
        if (!userText) return;

        // Add user message to UI
        appendMessage(userText, 'user');
        chatInput.value = '';

        // Show loading indicator
        const loadingId = showLoading();

        try {
            const response = await fetch('/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message: userText })
            });

            const result = await response.json();
            
            // Remove loading indicator
            removeLoading(loadingId);

            if (response.ok) {
                appendMessage(result.reply, 'bot');
            } else {
                appendMessage(result.reply || 'Sorry, I encountered an error.', 'bot');
            }

        } catch (error) {
            console.error('Chat API Error:', error);
            removeLoading(loadingId);
            appendMessage('Drive smoothly and maintain steady speed for better mileage.', 'bot');
        }
    });

    function appendMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `message-${sender}`);
        
        const textElement = document.createElement('p');
        textElement.innerText = text;
        
        messageDiv.appendChild(textElement);
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showLoading() {
        const id = 'loading-' + Date.now();
        const messageDiv = document.createElement('div');
        messageDiv.id = id;
        messageDiv.classList.add('message', 'message-bot');
        
        messageDiv.innerHTML = `
            <div class="typing-indicator">
                <span></span><span></span><span></span>
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return id;
    }

    function removeLoading(id) {
        const loadingElement = document.getElementById(id);
        if (loadingElement) {
            loadingElement.remove();
        }
    }
});
