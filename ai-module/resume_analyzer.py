import re
import string
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from nltk.stem import WordNetLemmatizer

class ResumeAnalyzer:
    """
    NLP-based Resume Analyzer using TF-IDF and Cosine Similarity
    """
    
    def __init__(self):
        self.vectorizer = TfidfVectorizer(max_features=500)
        self.lemmatizer = WordNetLemmatizer()
        self._download_nltk_data()
        
    def _download_nltk_data(self):
        """Download required NLTK data"""
        try:
            nltk.download('punkt', quiet=True)
            nltk.download('stopwords', quiet=True)
            nltk.download('wordnet', quiet=True)
        except:
            pass
    
    def preprocess_text(self, text):
        """
        STEP 2: Text Preprocessing
        - Convert to lowercase
        - Remove punctuation
        - Tokenization
        - Remove stopwords
        - Lemmatization
        """
        # Lowercase
        text = text.lower()
        
        # Remove punctuation
        text = text.translate(str.maketrans('', '', string.punctuation))
        
        # Tokenization
        tokens = word_tokenize(text)
        
        # Remove stopwords
        stop_words = set(stopwords.words('english'))
        tokens = [word for word in tokens if word not in stop_words]
        
        # Lemmatization
        tokens = [self.lemmatizer.lemmatize(word) for word in tokens]
        
        return ' '.join(tokens)
    
    def extract_features(self, texts):
        """
        STEP 3: Feature Extraction using TF-IDF
        Converts text into numerical vectors
        """
        return self.vectorizer.fit_transform(texts)
    
    def calculate_match_score(self, resume_text, job_description):
        """
        STEP 4-5: Calculate similarity and predict match score
        
        Args:
            resume_text: Candidate's resume text
            job_description: Job requirements text
            
        Returns:
            Match score as percentage (0-100)
        """
        # Preprocess both texts
        resume_processed = self.preprocess_text(resume_text)
        job_processed = self.preprocess_text(job_description)
        
        # Create TF-IDF vectors
        tfidf_matrix = self.vectorizer.fit_transform([resume_processed, job_processed])
        
        # Calculate cosine similarity
        similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
        
        # Convert to percentage
        match_score = round(similarity * 100, 2)
        
        return match_score
    
    def train_model(self, sample_resumes=None, sample_jobs=None):
        """
        STEP 4: Model Training
        Train the vectorizer with sample data
        """
        if sample_resumes is None:
            # Sample training data
            sample_resumes = [
                "Java developer with Spring Boot experience MongoDB React",
                "Python data scientist machine learning TensorFlow pandas",
                "Frontend developer React Angular TypeScript JavaScript",
                "DevOps engineer AWS Docker Kubernetes CI/CD",
                "Full stack developer Node.js Express MongoDB React"
            ]
        
        # Preprocess all samples
        processed_samples = [self.preprocess_text(text) for text in sample_resumes]
        
        # Fit the vectorizer
        self.vectorizer.fit(processed_samples)
        
        return True
    
    def rank_candidates(self, applications, job_description):
        """
        STEP 6: Ranking
        Sort candidates based on match score
        """
        ranked = []
        
        for app in applications:
            score = self.calculate_match_score(app['resumeText'], job_description)
            ranked.append({
                'candidateId': app['candidateId'],
                'matchScore': score,
                'application': app
            })
        
        # Sort by match score (descending)
        ranked.sort(key=lambda x: x['matchScore'], reverse=True)
        
        return ranked
