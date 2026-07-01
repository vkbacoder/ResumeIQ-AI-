from ollama import chat
import json


class OllamaService:

    @staticmethod
    def generate(prompt: str):

        response = chat(
            model="llama3:8b",
            format="json",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        return json.loads(
            response["message"]["content"]
        )