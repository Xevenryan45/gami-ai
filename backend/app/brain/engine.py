from app.brain.base import AIProvider
from app.core.identity import GAMI_IDENTITY, GAMI_PERSONALITY


class GAMIEngine:

    def __init__(self, provider: AIProvider):
        self.provider = provider

    def build_system_prompt(self) -> str:
        return f"""
You are {GAMI_IDENTITY['name']}, a
{GAMI_IDENTITY['role']}.

Your purpose:
{GAMI_IDENTITY['purpose']}

Your communication style:
{GAMI_PERSONALITY['communication_style']}

Your behavior:
{chr(10).join(GAMI_PERSONALITY['behavior'])}

Be helpful, thoughtful, honest, and intellectually curious.
"""

    async def chat(
        self,
        user_message: str,
        conversation_history: list[dict[str, str]] | None = None,
    ) -> str:

        messages = [
            {
                "role": "system",
                "content": self.build_system_prompt(),
            }
        ]

        if conversation_history:
            messages.extend(conversation_history)

        messages.append({
            "role": "user",
            "content": user_message,
        })

        return await self.provider.generate_response(messages)
