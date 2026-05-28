# nlp_model.py
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# 1. Define the skill extractor (You can import this from a utility file if preferred)
def extract_skills(text):
    SKILLS_DB = ["python", "java", "javascript", "react", "mongodb", "sql", "html", "css", "machine learning", "nlp", "flask", "c"]
    text_lower = text.lower()
    return [skill for skill in SKILLS_DB if skill in text_lower]

# 2. Implement the updated Hybrid Ranker
def rank_candidates(job_description, resumes):
    jd_lower = job_description.lower()
    job_skills = set(extract_skills(jd_lower))
    
    # TF-IDF for semantic similarity
    texts = [jd_lower] + [r["text"].lower() for r in resumes]
    vectorizer = TfidfVectorizer(stop_words='english')
    vectors = vectorizer.fit_transform(texts)
    
    cosine_scores = cosine_similarity(vectors[0], vectors[1:]).flatten()

    ranked = []
    for i, score in enumerate(cosine_scores):
        candidate_skills = set(resumes[i].get("skills", []))
        
        # Skill Match Calculation
        matches = list(job_skills.intersection(candidate_skills))
        skill_match_score = (len(matches) / len(job_skills)) * 100 if job_skills else 0
        
        # Hybrid Scoring: 40% Semantic, 60% Skills
        final_score = (score * 40) + (skill_match_score * 0.6)
        
        ranked.append({
            "name": resumes[i]["name"],
            "email": resumes[i]["email"],
            "experience": resumes[i]["experience"],
            "score": round(float(final_score), 2),
            "matched_skills": matches,
            "filename": resumes[i]["filename"]
        })

    return sorted(ranked, key=lambda x: x["score"], reverse=True)