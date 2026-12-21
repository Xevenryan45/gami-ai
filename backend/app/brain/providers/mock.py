from app.brain.base import AIProvider


class MockProvider(AIProvider):

    async def generate_response(
        self,
        messages: list[dict[str, str]]
    ) -> str:

        # Find the latest user message
        user_message = next(
            (
                message["content"]
                for message in reversed(messages)
                if message["role"] == "user"
            ),
            "",
        )

        return (
            "Hello! I'm GAMI. Your message has reached "
            "my Python backend successfully.\n\n"
            f"You said: {user_message}\n\n"
            "My actual conversational intelligence is "
            "still being developed. This is my temporary "
            "development provider."
        )
