# ntu-techfest-2026
NTU SCDS TechFest 2026 Team 84

## Backend
### Setup Backend
```
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Run
```
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Swagger
Available at http://localhost:8000/docs

### Database scaffolding of models
```
cd backend
./generate_models.sh
```

### Useful docs
https://docs.sqlalchemy.org/en/20/orm/quickstart.html
https://fastapi.tiangolo.com/tutorial/extra-data-types/#other-data-types
https://fastapi.tiangolo.com/tutorial/body/#import-pydantics-basemodel


## Frontend

```
cd frontend
npm i
npm run dev
```