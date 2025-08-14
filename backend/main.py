from fastapi import FastAPI, UploadFile, File
from fastapi.responses import JSONResponse
import PyPDF2
import docx
import spacy
import openai
import os
import tempfile

app = FastAPI()
nlp = spacy.load("en_core_web_sm")

openai.api_key = "YOUR_OPENAI_API_KEY"  

def extract_text_pdf(file_path):
    reader = PyPDF2.PdfReader(file_path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    return text

def extract_text_docx(file_path):
    doc = docx.Document(file_path)
    text = ""
    for para in doc.paragraphs:
        text += para.text + "\n"
    return text

def analyze_text_openai(text):
    doc = nlp(text)
    clauses = [sent.text.strip() for sent in doc.sents if sent.text.strip()]

    prompt = f"""
    متن قرارداد زیر را تحلیل کن و موارد زیر را استخراج کن:
    1- بندهای مهم
    2- ریسک‌ها و تبعات هر بند
    3- پیشنهادات تعدیلی
    متن قرارداد: {text}
    """
    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=800
    )
    analysis = response.choices[0].message.content
    return clauses, analysis

@app.post("/analyze")
async def analyze_contract(file: UploadFile = File(...)):
    if not file.filename.endswith((".pdf", ".docx", ".txt")):
        return JSONResponse(content={"error": "فرمت فایل پشتیبانی نمی‌شود"}, status_code=400)
    
    suffix = os.path.splitext(file.filename)[1]
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp_file:
        tmp_file.write(await file.read())
        tmp_file_path = tmp_file.name

    try:
        if suffix == ".pdf":
            text = extract_text_pdf(tmp_file_path)
        elif suffix == ".docx":
            text = extract_text_docx(tmp_file_path)
        else:  # txt
            with open(tmp_file_path, "r", encoding="utf-8") as f:
                text = f.read()

        # تحلیل متن
        clauses, analysis = analyze_text_openai(text)

        return {
            "clauses": clauses,
            "analysis": analysis,
            "message": "تحلیل قرارداد با موفقیت انجام شد"
        }
    finally:
        # پاک کردن فایل موقت
        os.remove(tmp_file_path)

# مسیر تست
@app.get("/")
def read_root():
    return {"message": "API is working"}
