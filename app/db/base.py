from sqlmodel import SQLModel

# Importar modelos para que queden registrados en SQLModel.metadata
from app.models import Diagram, Project, User  # noqa: F401


metadata = SQLModel.metadata

