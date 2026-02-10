# AI/NLP Resume Analyzer Module

This is the core innovation of the ATS system - an NLP-based resume matching engine.

## How It Works

### Step 1: Data Collection
- Sample resumes (PDF/Text)
- Job descriptions

### Step 2: Text Preprocessing
- Convert PDF → text
- Lowercasing
- Stop-word removal
- Tokenization
- Lemmatization

### Step 3: Feature Extraction
- **TF-IDF Vectorizer**: Converts text into numerical vectors
- Captures importance of words in documents

### Step 4: Model Training
- Train on sample resume and job description pairs
- Build vocabulary and feature space

### Step 5: Prediction
- Input: Resume + Job description
- Output: Match percentage (0-100%)
- Uses **Cosine Similarity** to measure text similarity

### Step 6: Ranking
- Sort candidates by match score
- Return top candidates to HR

## Setup

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the service
python app.py
```

The API will be available at `http://localhost:5000`

## API Endpoints

### POST /api/analyze
Analyze resume and calculate match score

**Request:**
```json
{
  "resumeText": "Java developer with Spring Boot...",
  "jobId": "job123"
}
```

**Response:**
```json
{
  "matchScore": 85.5,
  "status": "success"
}
```

### POST /api/train
Train the NLP model with sample data

## Technologies

- **Flask**: REST API framework
- **scikit-learn**: TF-IDF and Cosine Similarity
- **NLTK**: Natural Language Processing
- **NumPy**: Numerical computations

## Algorithm Details

### TF-IDF (Term Frequency-Inverse Document Frequency)
- Measures word importance in documents
- Higher score = more relevant word

### Cosine Similarity
- Measures angle between two vectors
- Range: 0 (no similarity) to 1 (identical)
- Formula: cos(θ) = (A · B) / (||A|| × ||B||)
