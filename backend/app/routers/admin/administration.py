# Misc Administration API used for bootstrapping the DB with data
import datetime
import os
import csv

from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from backend.app.config import get_db
from backend.app.models import Job, WorkplaceModel

router = APIRouter()

data_path = "app/data/"

@router.get("/list")
def list_data_files():
    files = os.listdir(data_path)
    return { "files": files }

@router.get("/efinancialcareers")
def import_efc(db: Session = Depends(get_db)):
    f = os.path.join(data_path, "efinancialcareers.csv")
    # read file into string. don't need to check if file exists
    data = None
    with open(f, "r") as file:
        csvreader = csv.DictReader(file)
        for row in csvreader:
            job = Job()
            job.title = row["title"]
            job.company = row["company"]
            job.location = row["location"]
            job.posted_at = extract_posted_at(row["posted"])
            job.workplace_model_id = get_wpmid(row["workplace_model"])
            job.employment_type_id = get_emptid(row["employment_type"])
            job.salary_desc = row["salary"]
            job.description = row["job_description"]
            job.url = row["url"]
            db.add(job)
        db.commit()



def extract_posted_at(posted: str) -> str | None:
    try:
        toks = posted.split(" ")
        dcount = int(toks[1])
        today = datetime.date.today()
        ret = today - datetime.timedelta(days=dcount)
        return ret
    except:
        return None

def get_wpmid(workplace_model: str) -> str | None:
    select(WorkplaceModel)



