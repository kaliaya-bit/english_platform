import base64
import os
from pathlib import Path
from dotenv import load_dotenv
from openai import OpenAI

# Charger la clé OPENAI_API_KEY depuis .env
load_dotenv()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Pointer automatiquement vers le dossier frontend/assets à la racine du projet
PROJECT_ROOT = Path(__file__).resolve().parent
while PROJECT_ROOT.name != "english_platform" and PROJECT_ROOT.parent != PROJECT_ROOT:
    PROJECT_ROOT = PROJECT_ROOT.parent

ASSETS_DIR = PROJECT_ROOT / "frontend" / "assets"
ASSETS_DIR.mkdir(parents=True, exist_ok=True)

STYLE_BASE = (
    "Children's educational storybook illustration, soft pastel colors, clean thin dark outlines, "
    "warm friendly lighting, flat 2D hand-drawn digital art style, no watermarks, no phone frame."
)

IMAGES_TO_GENERATE = [
    {
        "filename": "ch1_banner.png",
        "size": "1536x1024",
        "force": False,
        "prompt": (
            f"{STYLE_BASE} Wide banner on a soft cream-yellow background with tiny colorful stars. "
            "On the left, a cute little girl with brown pigtails and pink bows and a cute little boy with brown hair "
            "smiling and waving hands, with a white speech bubble saying 'Hello!' between them. "
            "On the right, stacked colorful toy blocks with letters A, B, C and playful numbers 1, 2, 3."
        ),
    },
    {
        "filename": "ch2_banner.png",
        "size": "1536x1024",
        "force": False,
        "prompt": (
            f"{STYLE_BASE} Wide banner inside a bright elementary classroom. "
            "On the left, a cute blue school backpack, a pink spiral notebook, and a yellow pencil. "
            "In the center, a wooden school desk with an open book and a green chalkboard in the background."
        ),
    },
    {
        "filename": "ch3_banner.png",
        "size": "1536x1024",
        "force": False,
        "prompt": (
            f"{STYLE_BASE} Wide banner in a sunny green meadow with soft trees. "
            "A happy family (father, mother, and young daughter smiling) standing next to a friendly brown-and-white dog, "
            "a cute grey cat, and a smiling spotted cow."
        ),
    },
    {
        "filename": "city_ch1.png",
        "size": "1024x1536",
        "force": True,
        "prompt": (
            f"{STYLE_BASE} Vertical illustrated map of a sunny green countryside village with a winding cobblestone stepping-stone path going from bottom to top, crossing two arched stone bridges over a gentle blue river. "
            "At the bottom left, two small cozy cottages next to the first stone bridge. "
            "In the middle right, next to the second bridge, a red-roofed elementary SCHOOL building with a clock tower and a grey padlock on its front door. "
            "In the upper left, a wooden FARM barn with a fenced yard, white chickens, a spotted cow, and a grey padlock on the barn door. "
            "At the very top on a green hill, a grand classical museum building with columns and a padlock on its door. "
            "Soft pastel storybook style, clean thin ink outlines, NO text, NO words, NO UI cards."
        ),
    },
    {
        "filename": "lesson_1_1.png",
        "size": "1024x1024",
        "force": False,
        "prompt": (
            f"{STYLE_BASE} Centered isolated illustration on a soft cream background. "
            "A happy young boy and girl sitting together on giant colorful ABC toy blocks, "
            "surrounded by floating pastel letters A, B, C, D, numbers 1, 2, 3, musical notes, and a smiling sun."
        ),
    },
    {
        "filename": "avatar_lina.png",
        "size": "1024x1024",
        "force": False,
        "prompt": (
            f"{STYLE_BASE} Cute circular portrait avatar of a smiling young girl with brown hair, "
            "two small pigtails with pink ribbons, rosy cheeks, soft pink background."
        ),
    },
    {
        "filename": "avatar_sami.png",
        "size": "1024x1024",
        "force": False,
        "prompt": (
            f"{STYLE_BASE} Cute circular portrait avatar of a smiling young boy with messy brown hair "
            "and a blue t-shirt, soft sky-blue background."
        ),
    },
    {
        "filename": "vocab_apple.png",
        "size": "1024x1024",
        "force": False,
        "prompt": f"{STYLE_BASE} Cute cartoon red apple with a green leaf on a clean white background, centered icon.",
    },
    {
        "filename": "vocab_boy.png",
        "size": "1024x1024",
        "force": False,
        "prompt": f"{STYLE_BASE} Cute cartoon smiling young boy with brown hair and blue t-shirt, clean white background, centered portrait.",
    },
    {
        "filename": "vocab_cat.png",
        "size": "1024x1024",
        "force": False,
        "prompt": f"{STYLE_BASE} Cute cartoon sitting orange-and-white tabby cat smiling gently, clean white background, full body centered.",
    },
    {
        "filename": "vocab_dog.png",
        "size": "1024x1024",
        "force": False,
        "prompt": f"{STYLE_BASE} Cute cartoon friendly brown-and-white puppy sitting, clean white background, centered.",
    },
    {
        "filename": "vocab_book.png",
        "size": "1024x1024",
        "force": False,
        "prompt": f"{STYLE_BASE} Cute cartoon colorful closed school book with a star on the cover, clean white background, centered.",
    },
    {
        "filename": "vocab_sun.png",
        "size": "1024x1024",
        "force": False,
        "prompt": f"{STYLE_BASE} Cute cartoon smiling bright yellow sun with soft rays, clean white background, centered.",
    },
    {
        "filename": "grammar_teacher_lina.png",
        "size": "1024x1536",
        "force": False,
        "prompt": (
            f"{STYLE_BASE} Full-body standing cute little girl teacher with brown hair, pink ribbons, "
            "blue overalls over a pink shirt, holding a wooden pointing stick, isolated on a clean white background."
        ),
    },
]


def generate_all_images():
    print(f"Génération des illustrations dans : {ASSETS_DIR}\n")
    for item in IMAGES_TO_GENERATE:
        out_path = ASSETS_DIR / item["filename"]
        if out_path.exists() and not item.get("force", False):
            print(f"⏭️ Déjà présent : {item['filename']}")
            continue

        print(f"⏳ Génération de {item['filename']}...")
        result = client.images.generate(
            model="gpt-image-2",
            prompt=item["prompt"],
            size=item["size"],
        )
        image_bytes = base64.b64decode(result.data[0].b64_json)
        out_path.write_bytes(image_bytes)
        print(f"✅ Enregistré : {out_path}")

    print("\n🎉 Toutes les illustrations sont prêtes dans frontend/assets/ !")


if __name__ == "__main__":
    generate_all_images()