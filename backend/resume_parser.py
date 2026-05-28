import pdfminer.high_level
import docx2txt
import re


# =========================================
# SKILLS DATABASE
# =========================================
SKILLS_DB = [
    "python",
    "java",
    "javascript",
    "react",
    "nodejs",
    "mongodb",
    "sql",
    "html",
    "css",
    "machine learning",
    "deep learning",
    "nlp",
    "flask",
    "django",
    "git",
    "github",
    "c++",
    "c",
    "android",
    "firebase",
    "aws",
    "docker",
    "kubernetes",
    "tensorflow",
    "pandas",
    "numpy",
]


# =========================================
# EXTRACT TEXT FROM PDF
# =========================================
def extract_text_from_pdf(file_path):
    return pdfminer.high_level.extract_text(file_path)


# =========================================
# EXTRACT TEXT FROM DOCX
# =========================================
def extract_text_from_docx(file_path):
    return docx2txt.process(file_path)


# =========================================
# EXTRACT EMAIL
# =========================================
def extract_email(text):

    match = re.findall(r'[\w\.-]+@[\w\.-]+', text)

    return match[0] if match else "Not Found"


# =========================================
# EXTRACT PHONE NUMBER
# =========================================
def extract_phone(text):

    match = re.findall(r'\+?\d[\d -]{8,12}\d', text)

    return match[0] if match else "Not Found"


# =========================================
# EXTRACT NAME
# =========================================
def extract_name(text):

    lines = text.strip().split("\n")

    for line in lines[:5]:
        line = line.strip()

        if len(line.split()) >= 2 and len(line) < 30:
            return line

    return "Unknown"


# =========================================
# DETECT EXPERIENCE
# =========================================
def detect_experience(text):

    text = text.lower()

    fresher_keywords = [
        "fresher",
        "internship",
        "student",
        "college project",
        "undergraduate",
        "entry level",
    ]

    experienced_keywords = [
        "years of experience",
        "worked at",
        "software engineer",
        "developer",
        "manager",
        "company",
        "employee",
        "team lead",
    ]

    for word in fresher_keywords:
        if word in text:
            return "Fresher"

    for word in experienced_keywords:
        if word in text:
            return "Experienced"

    return "Unknown"


# =========================================
# EXTRACT SKILLS
# =========================================
def extract_skills(text):

    text = text.lower()

    found_skills = []

    for skill in SKILLS_DB:
        if skill.lower() in text:
            found_skills.append(skill)

    return list(set(found_skills))


# =========================================
# MAIN RESUME PARSER
# =========================================
def extract_resume_data(file_path):

    # Extract text
    if file_path.endswith(".pdf"):
        text = extract_text_from_pdf(file_path)

    elif file_path.endswith(".docx"):
        text = extract_text_from_docx(file_path)

    else:
        text = ""

    # Clean text
    text = text.replace("\n", " ")

    # Return parsed data
    return {
        "name": extract_name(text),
        "email": extract_email(text),
        "phone": extract_phone(text),
        "experience": detect_experience(text),
        "skills": extract_skills(text),
        "text": text,
    }