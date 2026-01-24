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

