import os
import requests
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/analyze', methods=['POST'])
def analyze():
    try:
        data = request.get_json()
        
        # Extract inputs
        distance = float(data.get('distance', 0))
        fuel = float(data.get('fuel', 0))
        speed = float(data.get('speed', 0))
        traffic = data.get('traffic', 'low')

        # Basic Validation
        if distance <= 0 or fuel <= 0:
            return jsonify({'error': 'Distance and fuel must be greater than zero.'}), 400

        # Calculate mileage
        mileage = distance / fuel
        
        # Calculate score (Base 100)
        score = 100
        
        if traffic == 'high':
            score -= 15
        elif traffic == 'medium':
            score -= 5
            
        if speed > 90:
            score -= 10
            
        if mileage < 10:
            score -= 20
            
        # Ensure score is within 0-100 bounds
        score = max(0, min(100, score))
        
        # Determine Category
        category = 'Poor'
        if score >= 80:
            category = 'Good'
        elif score >= 50:
            category = 'Average'
            
        # Generate suggestions
        suggestions = []
        if speed > 90:
            suggestions.append("Reduce speed below 90 km/h for better efficiency.")
        if traffic == 'high':
            suggestions.append("Try to avoid high traffic routes or travel during off-peak hours.")
        if mileage < 10:
            suggestions.append("Consider vehicle maintenance or smoother acceleration to improve low fuel efficiency.")
            
        if not suggestions:
            suggestions.append("Great job! Your driving habits are optimal for fuel efficiency.")

        # Return results
        return jsonify({
            'mileage': round(mileage, 2),
            'score': score,
            'category': category,
            'suggestions': suggestions
        })

    except ValueError:
        return jsonify({'error': 'Invalid numeric input provided.'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def get_ai_response(message):
    """
    Calls the LLM API to get a response.
    Returns a fallback string if API key is missing or an error occurs.
    """
    fallback_message = "Drive smoothly and maintain steady speed for better mileage."
    api_key = os.environ.get("OPENAI_API_KEY")
    
    # Check if API key exists
    if not api_key:
        return fallback_message
        
    try:
        url = "https://api.openai.com/v1/chat/completions"
        headers = {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}"
        }
        data = {
            "model": "gpt-3.5-turbo", # Using a common default model
            "messages": [
                {"role": "system", "content": "You are an automobile assistant focused on fuel efficiency. Give short, practical tips in simple language. Keep responses concise (1-2 lines)."},
                {"role": "user", "content": message}
            ]
        }
        
        response = requests.post(url, headers=headers, json=data, timeout=10)
        response.raise_for_status() # Raise exception for bad status codes
        
        result = response.json()
        return result["choices"][0]["message"]["content"]
        
    except Exception as e:
        # Fallback for network errors, invalid key, rate limits, etc.
        print(f"Chatbot Error: {e}")
        return fallback_message

@app.route('/chat', methods=['POST'])
def chat():
    """Route to handle chatbot messages."""
    data = request.get_json()
    user_message = data.get('message', '')
    
    if not user_message:
        return jsonify({'reply': 'Please provide a message.'}), 400
        
    reply = get_ai_response(user_message)
    return jsonify({'reply': reply})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
