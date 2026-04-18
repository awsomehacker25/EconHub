from fastapi import FastAPI, Body, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import os
from openai import AzureOpenAI

load_dotenv()

AZURE_OPENAI_ENDPOINT = os.getenv("AZURE_OPENAI_ENDPOINT")
AZURE_OPENAI_API_KEY = os.getenv("AZURE_OPENAI_API_KEY")
AZURE_OPENAI_DEPLOYMENT = os.getenv("AZURE_OPENAI_DEPLOYMENT")

if not (AZURE_OPENAI_ENDPOINT and AZURE_OPENAI_API_KEY and AZURE_OPENAI_DEPLOYMENT):
    # It's fine to run locally without keys for development; calls will fail until keys are set.
    print("Warning: AZURE OpenAI environment variables are not fully configured. Fill .env before calling the LLM.")

client = AzureOpenAI(
    api_key=AZURE_OPENAI_API_KEY,
    api_version="2025-01-01-preview",
    azure_endpoint=AZURE_OPENAI_ENDPOINT,
)

app = FastAPI(title="Econ Chatbot")

# Allow cross-origin requests from the frontend during development.
# Adjust `allow_origins` for production to specific domains.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QuestionRequest(BaseModel):
    question: str


class AnswerResponse(BaseModel):
    answer: str


def call_llm(prompt: str, max_tokens: int = 250) -> str:
    """Call Azure OpenAI chat completion and return the assistant text."""
    try:
        response = client.chat.completions.create(
            model=AZURE_OPENAI_DEPLOYMENT,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are an expert economist and financial educator. "
                        "Answer in clear, accessible language for a general audience. "
                        "When you must assume missing facts, state assumptions briefly."
                    ),
                },
                {"role": "user", "content": prompt},
            ],
            max_tokens=max_tokens,
            temperature=0.2,
            n=1,
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"LLM call failed: {e}")


@app.post("/econchat", response_model=AnswerResponse)
def econchat(req: QuestionRequest = Body(...)):
    """Endpoint that asks the model to assume the role of an economics expert and answer the user's question."""
    prompt = (
        "Assume you are a professional economist and economics educator. "
        "Provide a concise, evidence-informed answer aimed at a general audience. "
        "State any assumptions, keep the response to 3-6 sentences, and offer one practical takeaway.\n\n"
        f"User question: {req.question}"
    )

    answer = call_llm(prompt)
    return AnswerResponse(answer=answer)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("server.econchatbot:app", host="0.0.0.0", port=8000, reload=True)
