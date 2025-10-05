from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from pathlib import Path
import json

BASE = Path(__file__).resolve().parent

app = FastAPI(title="Test Server (no model)")

# mount static if exists
static_dir = BASE / "static"
if static_dir.exists():
    app.mount("/static", StaticFiles(directory=str(static_dir)), name="static")


@app.get("/api/health")
def health():
    return {"status": "ok", "note": "Test server (no model loaded)"}


@app.get("/api/features")
def features():
    fpath = BASE / "cpfp_feature_cols.json"
    if not fpath.exists():
        raise HTTPException(404, "features file not found")
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    return data


@app.get("/statistics")
def statistics():
    mpath = BASE / "cpfp_metadata.json"
    if not mpath.exists():
        raise HTTPException(404, "metadata file not found")
    with open(mpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    return data


@app.get("/")
def index():
    index_file = BASE / "index.html"
    if index_file.exists():
        return FileResponse(str(index_file))
    return JSONResponse({"message": "index.html not found"})
