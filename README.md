# NoteAI – AI-Based Notes Generator from PDFs

## 1. Project Overview

**NoteAI** is an AI-powered web application that automatically generates structured study notes from uploaded PDF documents.

Students often spend a significant amount of time reading lengthy PDF files and manually preparing notes. NoteAI simplifies this process by using Artificial Intelligence to understand PDF content and generate useful study material.

Users can upload PDF documents, generate AI-based summaries, extract important key points, and view detailed notes through an interactive web application. Generated notes can also be exported as PDF files for offline study and revision.

### Project Details

| Detail | Information |
|---|---|
| Project Name | NoteAI – AI-Based Notes Generator from PDFs |
| Project Type | Full Stack Web Application |
| Frontend | React.js, Vite, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| AI Service | Python, FastAPI, Google Gemini API |
| PDF Processing | pdf-parse |
| PDF Export | jsPDF |
| Authentication | JSON Web Token (JWT) |
| Academic Year | 2026–2027 |
| Institute | Uka Tarsadia University, Maliba Campus |
| Project Guide | Mr. Nikul Zinzuvadiya |

### Project Team

1. Harshita Shah – 202303103510081
2. Surbhi Khengar – 202303103510110

---

## 2. Problem Statement

Students frequently use PDF documents for academic learning. However, reading lengthy documents and manually preparing notes can be time-consuming.

Some common problems are:

- Students spend too much time reading lengthy PDFs.
- Important concepts can be difficult to identify.
- Manual note preparation requires additional effort.
- Revising large documents before examinations is difficult.
- Students need organized and concise study material.

**Proposed Solution:**

NoteAI provides an automated solution that extracts text from uploaded PDF documents and uses an AI model to generate summaries, key points, and detailed notes.

---

## 3. Objectives

The main objectives of NoteAI are:

1. To develop an easy-to-use web application for students.
2. To allow users to upload PDF documents.
3. To extract textual information from PDF files.
4. To integrate Artificial Intelligence for automatic note generation.
5. To generate meaningful summaries and important key points.
6. To display structured notes in a user-friendly interface.
7. To store generated notes securely in MongoDB.
8. To provide authentication using JWT.
9. To allow users to access previously generated notes.
10. To provide PDF export functionality for offline learning.

---

## 4. Technologies Used

### Frontend Technologies

**React.js**

React is a JavaScript library used to build interactive user interfaces. It allows the application to be divided into reusable components.

**Vite**

Vite is a frontend development and build tool that provides a fast development server.

**JavaScript**

JavaScript handles application logic, API communication, user interactions, and frontend functionality.

**CSS**

CSS is used to design the application's layout, colors, typography, buttons, forms, and responsive interface.

**React Router DOM**

It is used for navigation between different pages without reloading the entire application.

**Axios**

Axios is used to send HTTP requests from the frontend to the backend.

### Backend Technologies

**Node.js**

Node.js is a JavaScript runtime environment used to execute JavaScript outside the browser.

**Express.js**

Express.js is a Node.js framework used to create REST APIs and manage backend routes and middleware.

**MongoDB**

MongoDB is a NoSQL database that stores user information, uploaded document information, and generated notes.

**Mongoose**

Mongoose is an Object Data Modeling (ODM) library used to define schemas and interact with MongoDB.

**JSON Web Token (JWT)**

JWT is used to authenticate users and protect private API routes.

**pdf-parse**

This package is used to extract text from uploaded PDF documents.

### AI Service Technologies

**Python**

Python is used to implement the AI service.

**FastAPI**

FastAPI is a Python framework used to create the AI service API.

**Google Gemini API**

Gemini is used to analyze extracted PDF text and generate structured study notes.

**Pydantic**

Pydantic is used by FastAPI to validate request and response data structures.

### PDF Export

**jsPDF**

jsPDF is a JavaScript library used to create PDF documents in the browser from generated notes.

---

## 5. System Architecture

NoteAI follows a three-part architecture:

1. Frontend
2. Backend
3. AI Service

### Architecture Diagram

```text
              USER
                |
                v
        REACT FRONTEND
          (Vite + JS)
                |
                | HTTP Requests
                v
        NODE.JS BACKEND
            (Express)
                |
          +-----+------+
          |            |
          v            v
       MongoDB      PDF Text
       Database     Extraction
          |            |
          |            v
          |       Extracted Text
          |            |
          |            v
          |       PYTHON AI SERVICE
          |           (FastAPI)
          |            |
          |            v
          |       Google Gemini
          |            |
          |            v
          |       Generated Notes
          |            |
          +------------+
                |
                v
        REACT FRONTEND
                |
                v
         DISPLAY NOTES
                |
                v
           jsPDF Export
```

### Architecture Explanation

- The user interacts with the React frontend.
- The frontend sends requests to the Express backend.
- The backend authenticates the user and processes uploaded documents.
- PDF text is extracted using pdf-parse.
- The extracted content is sent to the Python FastAPI service.
- FastAPI communicates with Google Gemini.
- Gemini generates structured study notes.
- The backend stores the generated notes in MongoDB.
- The frontend retrieves and displays the saved notes.
- jsPDF can generate a downloadable PDF from the generated note content.

---

## 6. Main Modules

### Module 1: User Authentication

This module manages user registration, login, and authentication.

Functions:

- User registration.
- User login.
- Password verification.
- JWT token generation.
- Protected routes.
- User session handling.

### Module 2: PDF Upload

This module allows users to upload PDF documents.

Functions:

- Select a PDF file.
- Validate file type.
- Validate file size.
- Upload the document to the backend.
- Store document information.
- Display uploaded documents.

The application restricts PDF uploads to a maximum size of 10 MB.

### Module 3: PDF Text Extraction

This module extracts text from uploaded PDF files.

Functions:

- Read uploaded PDF documents.
- Extract textual content.
- Prepare extracted text for AI processing.
- Handle extraction errors.

The `pdf-parse` package is used for text extraction.

### Module 4: AI Notes Generation

This is the main module of NoteAI.

Functions:

- Receive extracted PDF text.
- Send the text to the FastAPI AI service.
- Process the text using Google Gemini.
- Generate an AI summary.
- Extract important key points.
- Generate detailed notes.
- Return structured output.

Expected AI response structure:

```json
{
  "summary": "A short summary of the document.",
  "key_points": [
    "Important concept one",
    "Important concept two",
    "Important concept three"
  ],
  "content": "Detailed notes generated from the document."
}
```

### Module 5: My Notes

This module displays previously generated notes.

Functions:

- View all saved notes.
- Open individual notes.
- Read AI summaries.
- View key points.
- Read detailed notes.
- Access previously generated study material.

### Module 6: Note Details

This module displays the complete content of a selected note.

It includes:

- Note title.
- Original PDF filename.
- AI-generated summary.
- Important key points.
- Detailed notes.
- Navigation back to My Notes.

### Module 7: PDF Export

The PDF export module uses jsPDF to convert generated note content into a PDF document.

The PDF can contain:

- Project/application heading.
- Note title.
- AI summary.
- Key points.
- Detailed notes.

Users can open or download the generated PDF from the note details page.

---

## 7. Application Workflow

The complete working process is:

1. User opens the NoteAI application.
2. User registers or logs in.
3. The dashboard is displayed.
4. User selects a PDF document.
5. The frontend validates the file.
6. The PDF is uploaded to the backend.
7. The backend extracts text from the PDF.
8. Extracted text is sent to the Python AI service.
9. The AI service sends the content to Google Gemini.
10. Gemini analyzes the content.
11. Gemini generates a summary, key points, and detailed notes.
12. The backend receives the AI-generated response.
13. Generated notes are saved in MongoDB.
14. The frontend displays the generated notes.
15. Users can revisit their saved notes.
16. Users can export notes as PDF files.

---

## 8. Database Design

NoteAI uses MongoDB as its database.

The main collections are:

### A. Users Collection

Stores registered user information.

Typical fields:

| Field | Description |
|---|---|
| _id | Unique user ID |
| name | User name |
| email | User email address |
| password | Hashed password |
| createdAt | Account creation date |

Passwords should be stored in hashed form, not as plain text.

### B. Documents Collection

Stores information about uploaded PDF documents.

Typical fields:

| Field | Description |
|---|---|
| _id | Unique document ID |
| user | Reference to the user |
| title | Document title |
| originalFileName | Original PDF filename |
| status | Document processing status |
| createdAt | Upload date |

### C. Notes Collection

Stores AI-generated study notes.

Typical fields:

| Field | Description |
|---|---|
| _id | Unique note ID |
| user | Reference to the user |
| document | Reference to the uploaded document |
| title | Generated note title |
| summary | AI-generated summary |
| keyPoints | Array of important points |
| content | Detailed generated notes |
| createdAt | Note creation date |

The exact database fields should be confirmed from the project's Mongoose models.

### Relationships

- One user can upload multiple documents.
- One user can generate multiple notes.
- Each note is associated with its source document.
- User ownership is used to control access to private records.

---

## 9. API Endpoints

### Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Get current user information |

### Document APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/documents/upload` | Upload a PDF |
| GET | `/api/documents` | Retrieve user documents |
| GET | `/api/documents/:id` | Get document details |
| DELETE | `/api/documents/:id` | Delete a document |

### Notes APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/notes/generate/:documentId` | Generate AI notes |
| GET | `/api/notes` | Retrieve saved notes |
| GET | `/api/notes/:id` | Retrieve one note |
| DELETE | `/api/notes/:id` | Delete a note |

### AI Service API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/generate-notes` | Generate structured notes using AI |

The AI service runs separately from the Node.js backend.

---

## 10. Security Features

NoteAI uses several security measures:

1. JWT-based authentication.
2. Protected backend routes.
3. User-specific access to documents and notes.
4. Password hashing.
5. PDF file type validation.
6. PDF file size validation.
7. Environment variables for API keys and database configuration.
8. Backend validation of incoming requests.

Sensitive API keys should never be exposed in frontend code or uploaded to a public GitHub repository.

---

## 11. Installation and Setup

### Prerequisites

Install the following software:

- Node.js
- npm
- Python
- MongoDB
- Visual Studio Code
- Git

You also need a Google Gemini API key.

### Project Folder Structure

```text
ai-notes-generator/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   │       └── generateNotesPdf.js
│   │
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
└── ai-service/
    ├── app/
    │   └── main.py
    ├── venv/
    ├── requirements.txt
    └── .env
```

*Note: This is a logical overview. Your actual project may contain additional files and folders.*

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project:

```bash
cd ai-notes-generator
```

### Step 2: Configure Backend

```bash
cd backend
npm install
```

Create a `.env` file using the following variable names:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
AI_SERVICE_URL=http://127.0.0.1:8000
```

Use the exact environment variable names expected by your backend code.

Start the backend:

```bash
npm run dev
```

### Step 3: Configure AI Service

Open another terminal:

```bash
cd ai-service
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create an `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_configured_gemini_model
```

Start FastAPI:

```bash
uvicorn app.main:app --reload --port 8000
```

### Step 4: Configure Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Install jsPDF if it is not already installed:

```bash
npm install jspdf
```

Start the frontend:

```bash
npm run dev
```

### Step 5: Open the Application

Open the local Vite URL shown in your terminal. Normally:

```text
http://localhost:5173
```

### Services

| Service | Local Address |
|---|---|
| Frontend | http://localhost:5173 |
| Node.js Backend | http://localhost:5000 |
| Python AI Service | http://127.0.0.1:8000 |

---

## 12. Testing

The application should be tested with the following scenarios.

| Test Case | Expected Result |
|---|---|
| Register with valid information | User account is created |
| Login with valid credentials | User is authenticated |
| Login with incorrect password | Error message is displayed |
| Upload a valid PDF | Document is uploaded |
| Upload a non-PDF file | Validation error is displayed |
| Upload a PDF larger than 10 MB | Upload is rejected |
| Generate notes from a PDF | AI-generated notes are returned |
| Open My Notes | Saved notes are displayed |
| Open an individual note | Complete note is displayed |
| Download a generated note | PDF file is downloaded |
| Access protected APIs without authentication | Request is rejected |

Actual test results should be recorded after testing the application.

---

## 13. Advantages

1. Reduces manual note-making effort.
2. Saves students' study time.
3. Automatically identifies important information.
4. Generates structured study notes.
5. Provides a simple user interface.
6. Stores previously generated notes.
7. Supports offline study through PDF export.
8. Uses separate frontend, backend, and AI service layers.
9. Can be extended with additional AI features.

---

## 14. Limitations

1. AI-generated notes may occasionally contain incorrect or incomplete information.
2. The quality of generated notes depends on the quality of extracted PDF text.
3. Scanned PDFs may require OCR support if they do not contain selectable text.
4. AI generation requires an internet connection and a working API service.
5. Gemini API availability and usage limits can affect note generation.
6. Very lengthy PDFs may require text chunking or other processing strategies.
7. Complex PDF layouts, images, tables, and mathematical formulas may not be represented perfectly by text extraction.

---

## 15. Future Enhancements

The project can be improved by adding:

1. OCR support for scanned PDF documents.
2. AI-generated multiple-choice questions.
3. Automatic quiz generation.
4. Flashcard generation.
5. Multilingual note generation.
6. Audio summaries and text-to-speech.
7. AI chatbot for asking questions from uploaded PDFs.
8. Highlighting important sections.
9. More advanced PDF formatting.
10. Cloud storage and sharing features.
11. Note editing and customization.
12. Better support for tables, diagrams, and mathematical content.

---

## 16. Conclusion

NoteAI is an AI-powered study assistance application designed to reduce the time and effort required to prepare academic notes.

The application combines React.js, Node.js, Express.js, MongoDB, Python FastAPI, and Google Gemini API to provide an integrated PDF-to-notes generation system.

Users can upload PDF documents, extract textual information, generate summaries, identify important key points, view detailed notes, and access previously saved study material.

The project demonstrates the practical integration of full-stack web development, database management, REST API communication, PDF processing, and Artificial Intelligence.

NoteAI can be further improved by introducing quizzes, OCR, multilingual support, and an AI-powered question-answering system.

---

