import re

from openai import OpenAI
client = OpenAI()

def get_skills_from_resume(resume_text: str) -> str:
    """
    todo: refine this
    """
    response = client.responses.create(
        model="gpt-5.2",
        input=f"Extract the key skills from the following resume:\n\n{resume_text}"
    )
    print("OpenAI response:", response)
    return response.output_text


def get_match_percentage(resume_text: str, job_description: str) -> float:
    """
    Get a numeric 0-100 match percentage between a resume and job description.
    """
    print("Resume text", resume_text)
    print("Job description", job_description)
    response = client.responses.create(
        model="gpt-5.2",
        input=(
            "You are matching a resume to a job description. "
            "Return only a single number from 0 to 100 representing the match percentage.\n\n"
            f"Resume:\n{resume_text}\n\nJob Description:\n{job_description}"
        ),
    )
    raw = response.output_text.strip()
    match = re.search(r"(\d+(?:\.\d+)?)", raw)
    if not match:
        raise ValueError(f"Invalid match percentage: {raw}")
    val = float(match.group(1))
    if val < 0:
        return 0.0
    if val > 100:
        return 100.0
    return val
