# Misc Administration API used for bootstrapping the DB with data
import os

from fastapi import APIRouter, Depends, HTTPException, Response

router = APIRouter()

data_path = "app/data/"

@router.get("/list")
def list_data_files():
    files = os.listdir(data_path)
    return { "files": files }

@router.get("/efinancialcareers")
def import_efc():
    f = os.path.join(data_path, "efinancialcareers.csv")
    # read file into string. don't need to check if file exists
    data = None
    with open(f, "r") as file:
        data = file.read()
    if data is None:

