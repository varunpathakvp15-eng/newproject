<div align="center">

# 🚗 Fuel Efficiency Analyzer

[![Python](https://img.shields.io/badge/Python-3.8+-blue.svg?logo=python&logoColor=white)](https://www.python.org)
[![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B.svg?logo=streamlit&logoColor=white)](https://streamlit.io/)
[![Flask](https://img.shields.io/badge/Flask-000000.svg?logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

*An intelligent, full-stack web application to track, analyze, and optimize your vehicle's fuel consumption with AI-driven insights.*

</div>

---

## 📖 Overview

The **Fuel Efficiency Analyzer** goes beyond a basic calculator. It's a modern, dynamic dashboard that evaluates your driving data—distance, fuel consumption, speed, and traffic conditions—to generate an **Efficiency Score**. It features a premium dark-mode UI, live data charting, and a built-in AI assistant to give you personalized driving tips.

## ✨ Features

- **🎯 Smart Scoring Engine**: Calculates mileage and penalizes scores based on high speeds, heavy traffic, and poor fuel economy.
- **📊 Interactive Analytics**: Visualizes your trip history and mileage trends over time using Chart.js.
- **🤖 Integrated AI Chatbot**: A floating assistant powered by LLMs (with robust graceful fallback logic) to answer all your fuel efficiency questions.
- **💅 Premium UI/UX**: Built with a sleek dark theme, glassmorphism elements, fluid animations, and responsive flexbox layouts.
- **⚡ Real-time Feedback**: Instant category classification (Good, Average, Poor) with color-coded alerts.

## 🛠️ Tech Stack

- **Backend**: Python, Flask, Requests
- **Frontend**: HTML5, Vanilla CSS3 (Custom Dark Theme), JavaScript
- **Visualization**: Chart.js
- **AI Integration**: OpenAI-compatible API endpoints

## 🚀 Installation

Follow these steps to set up the project locally:

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/fuel-efficiency-analyzer.git
   cd fuel-efficiency-analyzer
   ```

2. **Create a virtual environment**
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows use: .venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install Flask requests
   ```

4. **Set your Environment Variables** (Optional: for AI Chatbot)
   ```bash
   export OPENAI_API_KEY="your-api-key-here"
   ```

## 💻 Usage

1. Start the Flask server:
   ```bash
   flask run
   ```
2. Open your browser and navigate to `http://127.0.0.1:5000`.
3. Input your trip data (Distance, Fuel, Speed, Traffic) and click **Analyze Performance**.
4. Click the floating chat widget on the bottom right to talk to the AI Auto Assistant!

## 📸 Demo/Screenshots

> *Note: Replace these placeholders with actual screenshots of your application.*

| Main Dashboard | AI Chatbot |
| :---: | :---: |
| <img src="https://via.placeholder.com/400x250.png?text=Dashboard+Screenshot" alt="Dashboard" width="400"/> | <img src="https://via.placeholder.com/400x250.png?text=Chatbot+Screenshot" alt="Chatbot" width="400"/> |

## 🔮 Future Scope

- [ ] **Database Integration**: Persist user trip data using SQLite or PostgreSQL.
- [ ] **User Authentication**: Allow users to create accounts and track long-term vehicle health.
- [ ] **Mobile App**: Port the frontend into a React Native or Flutter application.
- [ ] **GPS Integration**: Automatically pull speed and distance data via mobile GPS APIs.

## 🤝 Contributing

Contributions are always welcome! 
1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## ✍️ Author

**Varun**
- GitHub: [@yourusername](https://github.com/yourusername)

---
<div align="center">
  <i>Built with ❤️ for better mileage and a greener planet.</i>
</div>
