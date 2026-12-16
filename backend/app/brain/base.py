from abc import ABC, abstractmethod


class AIProvider(ABC):

    @abstractmethod
    async def generate_response(
        self,
        messages: list[dict[str, str]]
    ) -> str:
        """
        Generate an AI response from conversation messages.
        """
        pass
