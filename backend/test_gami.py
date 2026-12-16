
from app.core.identity import GAMI_IDENTITY, GAMI_PERSONALITY
from app.core.config import settings

print("=== GAMI IDENTITY ===")
print(GAMI_IDENTITY)

print("\n=== GAMI PERSONALITY ===")
print(GAMI_PERSONALITY)

print("\n=== GAMI CONFIGURATION ===")
print("Name:", settings.APP_NAME)
print("Version:", settings.APP_VERSION)
print("Environment:", settings.ENVIRONMENT)
