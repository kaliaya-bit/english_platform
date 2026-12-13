from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent
while PROJECT_ROOT.name != "english_platform" and PROJECT_ROOT.parent != PROJECT_ROOT:
    PROJECT_ROOT = PROJECT_ROOT.parent

LESSONS_DIR = PROJECT_ROOT / "frontend" / "assets" / "lessons"
LESSONS_DIR.mkdir(parents=True, exist_ok=True)


def make_house_svg(bg: str, wall: str, roof: str, badge_text: str, sub_icons: str) -> str:
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 175">
  <rect width="280" height="175" rx="22" fill="{bg}"/>
  <path d="M0 138 Q140 112 280 138 L280 175 L0 175 Z" fill="#95D5B2"/>
  <rect x="65" y="72" width="150" height="78" rx="12" fill="{wall}" stroke="#1E293B" stroke-width="2.5"/>
  <polygon points="52,75 140,26 228,75" fill="{roof}" stroke="#1E293B" stroke-width="2.5"/>
  <rect x="88" y="48" width="104" height="22" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
  <text x="140" y="63" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#0F172A" text-anchor="middle">{badge_text}</text>
  <rect x="124" y="106" width="32" height="44" rx="6" fill="#F4A261" stroke="#1E293B" stroke-width="2"/>
  {sub_icons}
</svg>"""


LESSON_ILLUSTRATIONS = {
    # Chapitre 1 : Greetings, Numbers & Colors
    "lesson_1_1.svg": make_house_svg(
        "#E0F2FE", "#FFF3D6", "#F97316", "ALPHABET & 1-10",
        '<rect x="78" y="88" width="28" height="24" rx="4" fill="#EF4444"/><text x="92" y="104" font-size="13" font-weight="bold" fill="#FFF" text-anchor="middle">ABC</text>'
        '<rect x="174" y="88" width="28" height="24" rx="4" fill="#3B82F6"/><text x="188" y="104" font-size="12" font-weight="bold" fill="#FFF" text-anchor="middle">1-10</text>'
    ),
    "lesson_1_2.svg": make_house_svg(
        "#DCFCE7", "#FEF9C3", "#10B981", "HELLO & GOODBYE",
        '<rect x="18" y="22" width="84" height="32" rx="12" fill="#FFF" stroke="#10B981" stroke-width="2"/>'
        '<text x="60" y="42" font-size="13" font-weight="bold" fill="#065F46" text-anchor="middle">Hello! 👋</text>'
        '<circle cx="92" cy="100" r="11" fill="#FDE68A"/><circle cx="188" cy="100" r="11" fill="#BFDBFE"/>'
    ),
    "lesson_1_3.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 175">
  <rect width="280" height="175" rx="22" fill="#F3E8FF"/>
  <path d="M24 148 A116 116 0 0 1 256 148" fill="none" stroke="#EF4444" stroke-width="9"/>
  <path d="M36 148 A104 104 0 0 1 244 148" fill="none" stroke="#F59E0B" stroke-width="9"/>
  <path d="M48 148 A92 92 0 0 1 232 148" fill="none" stroke="#10B981" stroke-width="9"/>
  <path d="M60 148 A80 80 0 0 1 220 148" fill="none" stroke="#3B82F6" stroke-width="9"/>
  <rect x="75" y="76" width="130" height="74" rx="12" fill="#FFFFFF" stroke="#6D28D9" stroke-width="2.5"/>
  <polygon points="62,79 140,30 218,79" fill="#EC4899" stroke="#6D28D9" stroke-width="2.5"/>
  <rect x="96" y="54" width="88" height="20" rx="6" fill="#FDE047"/>
  <text x="140" y="68" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#1E293B" text-anchor="middle">COLORS &amp; SHAPES</text>
  <circle cx="98" cy="104" r="11" fill="#EF4444"/>
  <polygon points="182,92 195,115 169,115" fill="#10B981"/>
  <rect x="126" y="110" width="28" height="40" rx="5" fill="#3B82F6"/>
</svg>""",
    # Chapitre 2 : School & Classroom
    "lesson_2_1.svg": make_house_svg(
        "#FEF3C7", "#FFFBEB", "#DC2626", "SCHOOL THINGS",
        '<rect x="80" y="88" width="26" height="26" rx="5" fill="#3B82F6"/><text x="93" y="106" font-size="14" text-anchor="middle">🎒</text>'
        '<rect x="174" y="88" width="26" height="26" rx="5" fill="#FACC15"/><text x="187" y="106" font-size="14" text-anchor="middle">✏️</text>'
    ),
    "lesson_2_2.svg": make_house_svg(
        "#E0E7FF", "#FFFFFF", "#4F46E5", "CLASSROOM",
        '<text x="93" y="106" font-size="18" text-anchor="middle">📖</text>'
        '<text x="187" y="106" font-size="18" text-anchor="middle">✋</text>'
    ),
    "lesson_2_3.svg": make_house_svg(
        "#FCE7F3", "#FFF1F2", "#DB2777", "DAYS OF WEEK",
        '<text x="93" y="106" font-size="16" text-anchor="middle">📅</text>'
        '<text x="187" y="106" font-size="15" font-weight="bold" fill="#9D174D" text-anchor="middle">MON-SUN</text>'
    ),
    # Chapitre 3 : Family & Animals
    "lesson_3_1.svg": make_house_svg(
        "#FFEDD5", "#FFF7ED", "#EA580C", "MY FAMILY",
        '<text x="93" y="107" font-size="18" text-anchor="middle">👨‍👩‍👧</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">❤️</text>'
    ),
    "lesson_3_2.svg": make_house_svg(
        "#DCFCE7", "#FEF2F2", "#B91C1C", "FARM & PETS",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🐶</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🐄</text>'
    ),
    "lesson_3_3.svg": make_house_svg(
        "#E0F2FE", "#F0F9FF", "#0284C7", "I LIKE / DON\'T",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🍎👍</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🥦👎</text>'
    ),
    # Chapitre 4 : Daily Routines & Time
    "lesson_4_1.svg": make_house_svg(
        "#FEF9C3", "#FFFBEB", "#D97706", "MORNING ROUTINE",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🌅</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🪥</text>'
    ),
    "lesson_4_2.svg": make_house_svg(
        "#E0E7FF", "#EEF2FF", "#4338CA", "TELLING TIME",
        '<text x="93" y="107" font-size="18" text-anchor="middle">⏰</text>'
        '<text x="187" y="107" font-size="14" font-weight="bold" fill="#312E81" text-anchor="middle">08:00</text>'
    ),
    "lesson_4_3.svg": make_house_svg(
        "#DCFCE7", "#F0FDF4", "#15803D", "AFTER SCHOOL",
        '<text x="93" y="107" font-size="18" text-anchor="middle">⚽</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🎨</text>'
    ),
    # Chapitre 5 : Clothes, Body & Feelings
    "lesson_5_1.svg": make_house_svg(
        "#FCE7F3", "#FDF2F8", "#BE185D", "PARTS OF BODY",
        '<text x="93" y="107" font-size="18" text-anchor="middle">👀</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🖐️</text>'
    ),
    "lesson_5_2.svg": make_house_svg(
        "#E0F2FE", "#F0F9FF", "#0369A1", "CLOTHES & WEATHER",
        '<text x="93" y="107" font-size="18" text-anchor="middle">👕</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">☔</text>'
    ),
    "lesson_5_3.svg": make_house_svg(
        "#FEF3C7", "#FFFBEB", "#B45309", "FEELINGS",
        '<text x="93" y="107" font-size="18" text-anchor="middle">😊</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">😢</text>'
    ),
    # Chapitre 6 : Home, Town & Directions
    "lesson_6_1.svg": make_house_svg(
        "#FFEDD5", "#FFF7ED", "#C2410C", "ROOMS & FURNITURE",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🛋️</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🛏️</text>'
    ),
    "lesson_6_2.svg": make_house_svg(
        "#E0E7FF", "#EEF2FF", "#3730A3", "PLACES IN TOWN",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🏥</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🏫</text>'
    ),
    "lesson_6_3.svg": make_house_svg(
        "#DCFCE7", "#F0FDF4", "#166534", "DIRECTIONS",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🧭</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">➡️</text>'
    ),
    # Chapitre 7 : Jobs, Hobbies & Communication
    "lesson_7_1.svg": make_house_svg(
        "#E0F2FE", "#F0F9FF", "#1D4ED8", "JOBS",
        '<text x="93" y="107" font-size="18" text-anchor="middle">👩‍⚕️</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">👨‍🚒</text>'
    ),
    "lesson_7_2.svg": make_house_svg(
        "#F3E8FF", "#FAF5FF", "#7E22CE", "HOBBIES",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🎸</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🏊</text>'
    ),
    "lesson_7_3.svg": make_house_svg(
        "#FEF9C3", "#FFFBEB", "#CA8A04", "INTRODUCING",
        '<text x="93" y="107" font-size="18" text-anchor="middle">💬</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🤝</text>'
    ),
    # Chapitre 8 : Food, Health & Environment
    "lesson_8_1.svg": make_house_svg(
        "#FEE2E2", "#FEF2F2", "#DC2626", "HEALTHY FOOD",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🥗</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🍓</text>'
    ),
    "lesson_8_2.svg": make_house_svg(
        "#FFEDD5", "#FFF7ED", "#EA580C", "AT THE MARKET",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🛒</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">💰</text>'
    ),
    "lesson_8_3.svg": make_house_svg(
        "#DCFCE7", "#F0FDF4", "#15803D", "PROTECT NATURE",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🌍</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🌱</text>'
    ),
    # Chapitre 9 : Travel, Holidays & World Culture
    "lesson_9_1.svg": make_house_svg(
        "#E0F2FE", "#F0F9FF", "#0284C7", "TRANSPORT",
        '<text x="93" y="107" font-size="18" text-anchor="middle">✈️</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🚆</text>'
    ),
    "lesson_9_2.svg": make_house_svg(
        "#FEF3C7", "#FFFBEB", "#D97706", "HOLIDAYS",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🏖️</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">🧳</text>'
    ),
    "lesson_9_3.svg": make_house_svg(
        "#F3E8FF", "#FAF5FF", "#6D28D9", "WORLD TRIP",
        '<text x="93" y="107" font-size="18" text-anchor="middle">🗺️</text>'
        '<text x="187" y="107" font-size="18" text-anchor="middle">📸</text>'
    ),
}


def generate_all_lesson_svgs():
    for filename, svg_data in LESSON_ILLUSTRATIONS.items():
        path = LESSONS_DIR / filename
        path.write_text(svg_data, encoding="utf-8")
    print(f"✅ {len(LESSON_ILLUSTRATIONS)} illustrations générées dans {LESSONS_DIR}")


if __name__ == "__main__":
    generate_all_lesson_svgs()