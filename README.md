# Legal Clause Risk Analyzer

**⚠️ DISCLAIMER: This tool is NOT legal advice. Always consult a qualified attorney for legal matters.**

A sophisticated zero-shot contract analysis system that identifies risky clauses in legal documents without requiring training data.

## 🎯 Overview

This system analyzes contracts, agreements, and terms & conditions to automatically detect and categorize risky clauses using:
- Zero-shot LLM reasoning
- Rule-based pattern detection
- Semantic similarity analysis
- Heuristic risk scoring
- Domain knowledge patterns

## 🚀 Features

### Risk Detection
- **High-Risk Clauses**: Auto-renewal traps, excessive penalties, arbitration restrictions, one-sided indemnity, liability limitations
- **Medium-Risk Clauses**: Ambiguous responsibilities, vague deadlines, broad confidentiality
- **Low-Risk Clauses**: Standard definitions, purpose statements, neutral boilerplate

### Analysis Output
For each clause:
- Risk Level (High/Medium/Low)
- Risk Score (0-100)
- Clear explanation in plain language
- Identified red flags
- Suggested safer rewrite
- Extracted key terms

### Modern UI
- Clean, minimal design with soft neutral colors
- Split-view: original contract + risk report
- Collapsible clause cards with color-coded risk levels
- PDF and text file upload support
- Export functionality

## 📁 Project Structure

```
legal-clause-analyzer/
├── backend/
│   ├── src/
│   │   ├── analyzers/
│   │   │   ├── clause_segmenter.py
│   │   │   ├── risk_classifier.py
│   │   │   ├── pattern_detector.py
│   │   │   └── rewrite_generator.py
│   │   ├── models/
│   │   │   ├── clause.py
│   │   │   └── risk_analysis.py
│   │   ├── utils/
│   │   │   ├── text_processor.py
│   │   │   └── pdf_handler.py
│   │   ├── config/
│   │   │   ├── patterns.py
│   │   │   └── settings.py
│   │   └── api/
│   │       ├── routes.py
│   │       └── app.py
│   ├── requirements.txt
│   └── run.py
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── AnalyzerPage.jsx
│   │   │   ├── ClauseCard.jsx
│   │   │   └── ExportView.jsx
│   │   ├── styles/
│   │   │   └── main.css
│   │   ├── utils/
│   │   │   └── api.js
│   │   └── App.jsx
│   ├── package.json
│   └── index.html
├── examples/
│   └── sample_contract.txt
└── docs/
    ├── ARCHITECTURE.md
    └── API_REFERENCE.md
```

## 🛠️ Technology Stack

**Backend:**
- Python 3.9+
- Flask (REST API)
- OpenAI GPT (zero-shot classification)
- Sentence Transformers (embeddings)
- spaCy (NLP processing)
- PyPDF2 (PDF parsing)

**Frontend:**
- React 18
- Modern CSS3
- Fetch API

## 📋 Installation

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm
```

### Frontend Setup

```bash
cd frontend
npm install
```

## 🔧 Configuration

Create a `.env` file in the `backend/` directory:

```
OPENAI_API_KEY=your_openai_api_key_here
FLASK_ENV=development
PORT=5000
```

## 🚀 Running the Application

### Start Backend Server

```bash
cd backend
python run.py
```

Server runs on `http://localhost:5000`

### Start Frontend Development Server

```bash
cd frontend
npm start
```

Frontend runs on `http://localhost:3000`

## 📊 System Architecture

### 1. Preprocessing Pipeline
```
Document Upload → PDF/Text Extraction → Text Normalization → Clause Segmentation
```

### 2. Risk Analysis Engine
```
Segmented Clauses → Pattern Detection → Keyword Analysis → Semantic Similarity → LLM Evaluation → Risk Scoring → Report Generation
```

### 3. Output Generation
```
Risk Scores → Explanations → Rewrite Suggestions → JSON Response → Frontend Rendering
```

## 🎨 UI Color Palette

- **Background**: #FAFAFA (soft off-white)
- **Text Primary**: #2C3E50 (dark blue-gray)
- **Text Secondary**: #7F8C8D (medium gray)
- **High Risk**: #D9534F (muted red)
- **Medium Risk**: #F0AD4E (muted amber)
- **Low Risk**: #5BC0DE (muted blue)
- **Accent**: #3498DB (soft blue)
- **Borders**: #E0E0E0 (light gray)

## 📖 API Endpoints

### POST `/api/analyze`
Upload and analyze a contract document

**Request:**
```json
{
  "file": "multipart/form-data",
  "text": "optional raw text"
}
```

**Response:**
```json
{
  "clauses": [
    {
      "id": 1,
      "text": "...",
      "risk_level": "High",
      "risk_score": 85,
      "explanation": "...",
      "red_flags": ["auto-renewal", "no notice period"],
      "suggested_rewrite": "...",
      "key_terms": ["renewal", "termination"]
    }
  ],
  "summary": {
    "total_clauses": 25,
    "high_risk": 3,
    "medium_risk": 7,
    "low_risk": 15
  }
}
```

### GET `/api/health`
Health check endpoint

## 🧪 Example Usage

See `examples/sample_contract.txt` for a sample contract and expected output.

## 📄 License

MIT License

## 🤝 Contributing

Contributions welcome! Please read the contributing guidelines first.

## ⚖️ Legal Disclaimer

This tool is provided for informational purposes only and does not constitute legal advice. The analysis is automated and may contain errors or omissions. Always consult with a qualified attorney before making decisions based on this analysis.
