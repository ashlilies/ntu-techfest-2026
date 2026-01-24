# Jobs API
from fastapi import APIRouter, Depends, HTTPException, Response

router = APIRouter()

@router.get("/alive")
def alive():
    return { "alive": True }
