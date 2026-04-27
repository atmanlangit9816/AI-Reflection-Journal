# AI Reflection Journal Assistant

## Application Overview

AI Reflection Journal Assistant is a simple web application that helps users analyze a short personal reflection or journal entry using AI.

The user writes a reflection, and the application sends the text to an AI model through the OpenAI-compatible class endpoint. The AI then returns a short response with:

- Summary
- Main Feeling
- Helpful Advice
- Small Action Step

## Purpose of the Application

The purpose of this application is to demonstrate how artificial intelligence can be integrated into a simple software application. Instead of only storing journal entries, the app uses AI to understand the user's reflection and provide supportive feedback.

## Features

- Text area for writing a reflection
- AI-powered reflection analysis
- Summary of the user's entry
- Identification of the main feeling
- Practical advice
- Small action step
- Loading message while waiting for the AI response
- Local backend server to safely call the API

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- OpenAI-compatible class endpoint
- gpt-4o-mini model

## Project Structure

```text
AI Reflection Journal
│
├── backend
│   ├── server.js
│   ├── .env
│   ├── package.json
│   └── package-lock.json
├── index.html
├── style.css
├── script.js
└── README.md


How to Run the Application
1. Install backend dependencies

Open the terminal inside the backend folder and run:

npm install
2. Add API key

Create a .env file inside the backend folder and add:

OPENAI_API_KEY=your_api_key_here
3. Start the backend server

Inside the backend folder, run:

node server.js

Expected output:

Backend server running at http://localhost:3000
4. Open the frontend

Open index.html using Live Server in VS Code.

Important Security Note

The API key is stored inside the .env file in the backend folder. It should not be placed inside frontend JavaScript files because frontend files can be viewed in the browser.

The .env file should also not be uploaded to GitHub.
```
