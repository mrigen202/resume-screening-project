from flask import Flask, request, jsonify
from flask_cors import CORS
from bson import ObjectId
from bson.errors import InvalidId
import os
import shutil
from db import users_collection, shortlisted_collection, db

# Collection for persistent analysis results
analysis_collection = db["analysis_results"]

# Make sure extract_skills is exported from resume_parser
from resume_parser import extract_resume_data, extract_skills
from nlp_model import rank_candidates
from config import UPLOAD_FOLDER

app = Flask(__name__)
CORS(app)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

# Helper to serialize MongoDB objects (converts ObjectId to string)
def serialize(doc):
    if doc and "_id" in doc:
        doc["_id"] = str(doc["_id"])
    return doc

# =========================
# AUTH ROUTES
# =========================
@app.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()
    if not data.get("email") or not data.get("password"):
        return jsonify({"message": "Email & password required"}), 400
    if users_collection.find_one({"email": data["email"]}):
        return jsonify({"message": "User already exists"}), 400
    users_collection.insert_one({"name": data.get("name"), "email": data["email"], "password": data["password"]})
    return jsonify({"message": "Signup successful"}), 201

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    user = users_collection.find_one({"email": data.get("email"), "password": data.get("password")})
    if not user:
        return jsonify({"message": "Invalid credentials"}), 401
    return jsonify({"message": "Login success", "user": {"name": user.get("name"), "email": user.get("email")}})

# =========================
# UPLOAD & ANALYZE ROUTES
# =========================
@app.route("/upload", methods=["POST"])
def upload_resume():
    if "files" not in request.files:
        return jsonify({"message": "No files uploaded"}), 400
    
    files = request.files.getlist("files")
    if os.path.exists(app.config["UPLOAD_FOLDER"]):
        shutil.rmtree(app.config["UPLOAD_FOLDER"])
    os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)

    uploaded_data = []
    for file in files:
        if file.filename == "": continue
        path = os.path.join(app.config["UPLOAD_FOLDER"], file.filename)
        file.save(path)
        data = extract_resume_data(path)
        data["filename"] = file.filename
        uploaded_data.append(data)
    return jsonify({"message": "Resumes uploaded", "count": len(uploaded_data), "data": uploaded_data})

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()
    job_description = data.get("job_description")
    resumes = data.get("resumes")

    if not job_description or not resumes:
        return jsonify({"message": "Job description and resumes required"}), 400

    ranked = rank_candidates(job_description, resumes)
    required_skills = extract_skills(job_description)
    
    analysis_collection.delete_many({}) 
    if ranked:
        # Ensure scores are stored as numbers in DB
        for item in ranked:
            item['score'] = float(item.get('score', 0))
        analysis_collection.insert_many(ranked) 
    
    serialized_results = [serialize(item) for item in ranked]
    return jsonify({
        "message": "Analysis completed", 
        "results": serialized_results,
        "required_skills": required_skills
    })

# =========================
# HISTORY & SHORTLIST ROUTES
# =========================
@app.route("/analysis", methods=["GET"])
def get_analysis():
    return jsonify([serialize(d) for d in list(analysis_collection.find())])

@app.route("/delete-analysis/<string:id>", methods=["DELETE"])
def delete_analysis(id):
    try:
        result = analysis_collection.delete_one({"_id": ObjectId(id)})
        return jsonify({"message": "Deleted"}), 200 if result.deleted_count > 0 else 404
    except InvalidId:
        return jsonify({"message": "Invalid ID format"}), 400

@app.route("/shortlist", methods=["POST"])
def shortlist():
    data = request.get_json()
    data.pop("_id", None) 
    # Cast score to float to ensure correct numerical sorting
    data['score'] = float(data.get('score', 0))
    
    if shortlisted_collection.find_one({"email": data.get("email")}):
        return jsonify({"message": "Already shortlisted"}), 400
    shortlisted_collection.insert_one(data)
    return jsonify({"message": "Shortlisted successfully"}), 201

@app.route("/shortlisted", methods=["GET"])
def get_shortlisted():
    # .sort("score", -1) ranks candidates from highest score to lowest
    cursor = shortlisted_collection.find().sort("score", -1)
    return jsonify([serialize(d) for d in list(cursor)])

@app.route("/delete-shortlisted/<string:id>", methods=["DELETE"])
def delete_shortlisted(id):
    try:
        result = shortlisted_collection.delete_one({"_id": ObjectId(id)})
        if result.deleted_count > 0:
            return jsonify({"message": "Deleted"}), 200
        else:
            return jsonify({"message": "Not found"}), 404
    except InvalidId:
        return jsonify({"message": "Invalid ID format"}), 400

if __name__ == "__main__":
    app.run(debug=True)