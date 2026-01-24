import json
import re

from openai import OpenAI
client = OpenAI()

def get_skills_from_resume(resume_text: str) -> str:
    """
    todo: refine this
    """
    prompt = (
        "Extract the key skills from the following resume. "
        "Return one skill per line, each skill description should be 2-5 words.\n\n"
        f"{resume_text}"
    )
    print("OpenAI prompt:", prompt)
    response = client.responses.create(
        model="gpt-5.2",
        input=prompt,
    )
    print("OpenAI response:", response)
    return response.output_text


def get_match_percentage(resume_text: str, job_description: str) -> float:
    """
    Get a numeric 0-100 match percentage between a resume and job description.
    """
    prompt = (
        "You are matching a resume to a job description. "
        "Return only a single number from 0 to 100 representing the match percentage.\n\n"
        f"Resume:\n{resume_text}\n\nJob Description:\n{job_description}"
    )
    print("OpenAI prompt:", prompt)
    response = client.responses.create(
        model="gpt-5.2",
        input=prompt,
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


def get_job_scores(resume_text: str, job_description: str) -> dict:
    """
    Get match, hire, and interest scores from 0-100.
    """
    prompt = (
        "You are scoring a resume against a job description. "
        "Return only JSON with integer fields match_score, hire_score, interest_score, "
        "each from 0 to 100.\n\n"
        f"Resume:\n{resume_text}\n\nJob Description:\n{job_description}"
    )
    print("OpenAI prompt:", prompt)
    response = client.responses.create(
        model="gpt-5.2",
        input=prompt,
    )
    raw = response.output_text.strip()
    try:
        parsed = json.loads(raw)
    except json.JSONDecodeError:
        parsed = None
    if isinstance(parsed, dict):
        values = {
            "match_score": parsed.get("match_score"),
            "hire_score": parsed.get("hire_score"),
            "interest_score": parsed.get("interest_score"),
        }
        if all(val is not None for val in values.values()):
            for key in values:
                values[key] = int(float(values[key]))
            for key in values:
                values[key] = max(0, min(100, values[key]))
            return values
    values = {
        "match_score": None,
        "hire_score": None,
        "interest_score": None,
    }
    for key in values:
        match = re.search(rf"{key}\\s*[:=]\\s*(\\d+(?:\\.\\d+)?)", raw, re.IGNORECASE)
        if match:
            values[key] = int(float(match.group(1)))
    if any(val is None for val in values.values()):
        nums = re.findall(r"(\\d+(?:\\.\\d+)?)", raw)
        if len(nums) >= 3:
            values["match_score"] = int(float(nums[0]))
            values["hire_score"] = int(float(nums[1]))
            values["interest_score"] = int(float(nums[2]))
    if any(val is None for val in values.values()):
        raise ValueError(f"Invalid job scores: {raw}")
    for key in values:
        values[key] = max(0, min(100, values[key]))
    return values


def get_job_requirements(job_description: str) -> str:
    """
    Generate a concise job requirements description from a job description.
    """
    prompt = (
        "Summarize the key requirements for this job in 3-6 bullet points. "
        "Each bullet should be 2-5 words. "
        "Return plain text, one bullet per line.\n\n"
        f"Job Description:\n{job_description}"
    )
    print("OpenAI prompt:", prompt)
    response = client.responses.create(
        model="gpt-5.2",
        input=prompt,
    )
    return response.output_text.strip()
