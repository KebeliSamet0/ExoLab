"""ExoLab minimal wrapper.
Bu dosya sadece app.main_app içindeki FastAPI uygulamasını dışa aktarır.

Çalıştırma:
    uvicorn main:app --reload
"""

from app.main_app import app

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main_app:app", host="127.0.0.1", port=8000, reload=True)
