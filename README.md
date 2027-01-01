# BriefReady

### AI-Powered Client Requirement Analysis System

BriefReady is an AI-powered web application that transforms unstructured client messages into structured, actionable project requirements. It helps developers, freelancers and project teams identify ambiguities before starting development.

## Problem Statement

Client requirements are often incomplete, unclear or scattered across informal messages. This leads to:

-> Miscommunication between clients and developers.
-> Missing or misunderstood requirements.
-> Unnecessary clarification meetings.
-> Development delays and scope changes.

## Our Solution

BriefReady uses Generative AI to analyse client messages and convert them into structured project briefs, enabling faster and more informed project planning.

## Key Features

- **Clear Requirements:** Extracts confirmed project requirements.
- **Unclear Requirements:** Identifies ambiguous client expectations.
- **Missing Information:** Highlights essential details that have not been provided.
- **Questions to Ask:** Generates relevant clarification questions for the client.
- **AI-Powered Analysis:** Uses Google Gemini AI for intelligent requirement analysis.
- **Interactive Dashboard:** Displays structured results in an organised, user-friendly interface.

## Technology Stack

1. React.js -> Frontend 
2. Vite -> Frontend build tool 
3. CSS -> User interface styling 
4. Python -> Backend development 
5. FastAPI -> REST API 
6. Google Gemini API -> AI-powered analysis 
7. Vercel -> Frontend deployment 
8. Render -> Backend deployment 

## System Workflow

1. User enters a client message.
2. Frontend sends the message to the backend.
3. Gemini AI analyses the requirements.
4. Backend processes the structured response.
5. Results are displayed on the dashboard.

## Project Structure

BriefReady/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
│
├── .gitignore
└── README.md

## Installation and Setup

### Prerequisites

1. Python 3.10+
2. Node.js and npm
3. Git
4. Google Gemini API Key

### Step 1: Clone the Repository

git clone https://github.com/jhashivani075-blip/BriefReady
cd BriefReady

### Step 2: Set Up the Backend

cd backend
pip install -r requirements.txt

### Step 3: Configure Environment Variables

Create a .env file inside the backend directory.

GEMINI_API_KEY=your_gemini_api_key

### Step 4: Start the Backend

uvicorn main:app --reload

Backend runs at:

http://127.0.0.1:8000

### Step 5: Set Up the Frontend

Open another terminal from the project root.

cd frontend
npm install

Create a .env file inside the frontend directory.

VITE_API_URL=http://127.0.0.1:8000

### Step 6: Start the Frontend

npm run dev

Open "http://localhost:5173" .

## Environment Variables

1. GEMINI_API_KEY -> Google Gemini API authentication key 
2. VITE_API_URL ->  Backend API base URL 

## API Endpoint

### POST /analyze

Analyses a client message and returns structured requirements.

**Sample Request:**

json
{
  "message": "I need an e-commerce website with a product catalogue and shopping cart. My budget is ₹25,000."
}


**Response Categories:**

1. Clear Requirements
2. Unclear Requirements
3. Missing Information
4. Questions to Ask Client

## Live Demo

[BriefReady Backend](https://briefready-1haq.onrender.com/)
[API Documentation](https://briefready-1haq.onrender.com/docs)

## Future Roadmap

### 1. Requirement History & Project Management

Allow users to save, retrieve and manage previously analysed client messages.

**Why:** To maintain project continuity and avoid repeated analysis.

### 2. Exportable Project Briefs

Enable users to export structured requirements as downloadable PDF documents.

**Why:** To simplify collaboration and professional client communication.

### 3. Interactive Requirement Refinement

Allow users to provide additional client responses and regenerate updated project requirements.

**Why:** To progressively reduce ambiguity before development begins.

## Contributors

Developed by Team BriefReady.

## Acknowledgements

1. Google Gemini AI
2. React
3. FastAPI
4. Vercel
5. Render
