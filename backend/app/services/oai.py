import json
import re

from openai import OpenAI
client = OpenAI()

def get_skills_from_resume(resume_text: str) -> str:
    """
    todo: refine this
    """
    prompt = (
        "Extract a broad and inclusive list of skills from the following resume, "
        "including related tools, methods, and adjacent competencies implied by the experience. "
        "Return one skill per line.\n\n"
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
        "Return plain text, one bullet per line.\n\n"
        f"Job Description:\n{job_description}"
    )
    print("OpenAI prompt:", prompt)
    response = client.responses.create(
        model="gpt-5.2",
        input=prompt,
    )
    return response.output_text.strip()


def get_requirement_matches(requirements: list[str], resume_text: str) -> list[bool]:
    """
    Determine which requirements are met given a resume.
    Returns a list of booleans aligned to the requirements order.
    """
    def _fetch_matches(reqs: list[str], strict: bool = True) -> list[bool]:
        req_lines = "\n".join(f"{idx + 1}. {req}" for idx, req in enumerate(reqs))
        prompt = (
            "Given the user's resume and the job requirements, determine for each requirement "
            "whether the user meets it. Be lenient and assume related/adjacent experience counts. "
            "Return only JSON in the form {\"results\": [true, false, ...]} "
            "matching the requirement order.\n\n"
            f"Requirements:\n{req_lines}\n\nResume:\n{resume_text}"
        )
        print("OpenAI prompt:", prompt)
        response = client.responses.create(
            model="gpt-5.2",
            input=prompt,
        )
        raw = response.output_text.strip()
        try:
            parsed = json.loads(raw)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Invalid requirement matches: {raw}") from exc
        results = parsed.get("results") if isinstance(parsed, dict) else None
        if not isinstance(results, list):
            raise ValueError(f"Invalid requirement matches: {raw}")
        if len(results) != len(reqs):
            if strict:
                raise ValueError(f"Requirement match length mismatch: {raw}")
            trimmed = [bool(val) for val in results[: len(reqs)]]
            if len(trimmed) < len(reqs):
                trimmed.extend([False] * (len(reqs) - len(trimmed)))
            return trimmed
        return [bool(val) for val in results]

    try:
        return _fetch_matches(requirements, strict=True)
    except ValueError as exc:
        if "Requirement match length mismatch" not in str(exc):
            raise

    if len(requirements) < 2:
        raise ValueError("Requirement match length mismatch")

    # Retry with 2 or 4 batches only.
    batches: list[list[str]] = []
    mid = len(requirements) // 2
    batches = [requirements[:mid], requirements[mid:]]
    results = []
    mismatch = False
    for batch in batches:
        try:
            results.extend(_fetch_matches(batch, strict=True))
        except ValueError as exc:
            if "Requirement match length mismatch" in str(exc):
                mismatch = True
                break
            raise
    if not mismatch:
        return results

    if len(requirements) < 4:
        raise ValueError("Requirement match length mismatch")

    quarter = len(requirements) // 4
    batches = [
        requirements[:quarter],
        requirements[quarter: quarter * 2],
        requirements[quarter * 2: quarter * 3],
        requirements[quarter * 3:],
    ]
    results = []
    mismatch = False
    for batch in batches:
        try:
            results.extend(_fetch_matches(batch, strict=True))
        except ValueError as exc:
            if "Requirement match length mismatch" in str(exc):
                mismatch = True
                break
            raise
    if not mismatch:
        return results

    results = []
    for batch in batches:
        results.extend(_fetch_matches(batch, strict=False))
    return results
