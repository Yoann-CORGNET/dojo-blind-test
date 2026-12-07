import json
import os
from typing import Literal, TypedDict, final

SchemaType = Literal["string", "number", "integer", "boolean", "array", "object"]

# "$ref" is not a valid identifier, hence the functional syntax
ReferenceObject = TypedDict("ReferenceObject", {"$ref": str})


# @final lets type checkers narrow the union with `"$ref" in schema`
@final
class SchemaObject(TypedDict, total=False):
    type: SchemaType
    description: str
    format: str
    enum: list[str | int]
    nullable: bool
    required: list[str]
    properties: dict[str, "SchemaObject | ReferenceObject"]
    items: "SchemaObject | ReferenceObject"
    allOf: list["SchemaObject | ReferenceObject"]
    oneOf: list["SchemaObject | ReferenceObject"]


class Components(TypedDict):
    schemas: dict[str, SchemaObject]


class OpenApiDocument(TypedDict):
    components: Components


INDENT_DEPTH = 0

# Load OpenAPI spec file
with open("./openapi.json", "r") as f:
    openapi: OpenApiDocument = json.load(f)

target_directory: str = "src/lib/spotify/model"


def generate_spotify_client() -> None:
    print("\nLaunched generate-spotify-client script")
    print("Generating Spotify client from OpenApi spec file...\n")

    # Generate target directory
    os.makedirs(target_directory, exist_ok=True)

    schemas = openapi["components"]["schemas"]

    for type_name, type_schema in schemas.items():
        generate_type(type_name, type_schema)


def generate_type(type_name: str, type_schema: SchemaObject) -> None:
    print(f"Generating type {type_name}...")

    generated_code = get_generated_code(type_name, type_schema)

    # Write the generated TypeScript code to a file
    with open(f"{target_directory}/{type_name}.ts", "w") as f:
        f.write(generated_code)


def get_generated_code(type_name: str, type_schema: SchemaObject) -> str:
    imports = set()
    types = get_schema_type(type_schema, imports)

    generated = ""

    for object in imports:
        generated += f'import {{ {object} }} from "./{object}"\n'
    return generated + f"\nexport type {type_name} = {types};"


def get_generated_type(type_schema: SchemaObject, imports: set) -> str:
    global INDENT_DEPTH
    schema_type = type_schema.get("type")

    match schema_type:
        case "number" | "integer":
            return "number"
        case "string":
            return "string"
        case "boolean":
            return "boolean"
        case "array":
            item_type = get_schema_type(type_schema.get("items"), imports)
            # A | B[] would mean A | (B[]): wrap unions before adding []
            if " | " in item_type or " & " in item_type:
                item_type = f"({item_type})"
            return f"{item_type}[]"
        case "object":
            properties = type_schema.get("properties")
            if not properties:
                return "Record<string, unknown>"
            required = (
                type_schema.get("required") if type_schema.get("required") else []
            )
            obj = "{\n"
            INDENT_DEPTH += 1
            for name, schema in properties.items():
                obj += f"{'\t' * INDENT_DEPTH}{name} {'?' if name not in required else ''}: {get_schema_type(schema, imports)};\n"
            INDENT_DEPTH -= 1
            return obj + "}"
        case _:
            return ""


def get_schema_type(schema: SchemaObject | ReferenceObject, imports: set) -> str:
    # A TypedDict cannot be checked with isinstance: test the "$ref" key instead
    if "$ref" in schema:
        # "#/components/schemas/ImageObject" -> "ImageObject"
        _type = schema["$ref"].split("/")[-1]
        imports.add(_type)
        return _type
    if one_of := schema.get("oneOf"):
        # oneOf: [A, B] -> A | B
        return " | ".join(get_schema_type(s, imports) for s in one_of)
    if all_of := schema.get("allOf"):
        # allOf: [A, B] -> A & B
        members = [get_schema_type(s, imports) for s in all_of]
        # & binds tighter than |: wrap unions so A & (B | C) keeps its meaning
        return " & ".join(f"({m})" if " | " in m else m for m in members)
    if enum := schema.get("enum"):
        # enum: ["track", "episode"] -> "track" | "episode"
        # json.dumps quotes strings and leaves numbers as is, like TS literals
        return " | ".join(json.dumps(value) for value in enum)
    return get_generated_type(schema, imports)


# Run the generation script
generate_spotify_client()
