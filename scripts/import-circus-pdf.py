"""Generate straps-a-holics.ts from extracted PDF text."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEXT = (ROOT / ".data" / "circus_grading_standards_extracted.txt").read_text(encoding="utf-8")

MOVE_TYPES = (
    "CONDITIONING",
    "FUNDAMENTAL TRANSITION",
    "FOUNDATION HOLD",
    "STRENGTH INVERSION",
    "SUPPORTED HOLD",
    "TRANSITION",
    "STRENGTH HOLD",
)

GRADES = [
    {
        "gradeNumber": 101,
        "name": "Grade 101 — Conditioning",
        "description": "Scapular control, hip flexion, and straddle strength. Entry point for all students.",
        "moves": [
            "Shoulder raises (scapular depression)",
            "Knee-ups",
            "Leg-ups (straight leg raises)",
            "Straddle leg-ups — one foot to strap",
            "Straddle leg-ups (full)",
        ],
    },
    {
        "gradeNumber": 201,
        "name": "Grade 201 — Foundations & Inversions",
        "description": "Skin the Cat, two-arm inversion, and Thomas family (one-hand-on-both-straps grip).",
        "moves": [
            "Skin the Cat",
            "Two-arm supported inversion",
            "Thomas (one-arm grip, two straps)",
            "Reverse Thomas (one-arm grip, two straps)",
        ],
    },
    {
        "gradeNumber": 301,
        "name": "Grade 301 — Holds, Transitions & Levers",
        "description": "Supported holds, Thomas transitions, backlever, and frontlever progressions.",
        "moves": [
            "Nutcracker (from two-arm inversion)",
            "Meathook (from two-arm inversion)",
            "Flag / Side planche (from two-arm inversion)",
            "Thomas to Nutcracker",
            "Thomas to Meathook",
            "Thomas to Backlever",
            "Backlever",
            "Backlever — side entry",
            "Frontlever",
        ],
    },
]

parts = re.split(
    r"\n(?=[^\n]+\n (?:CONDITIONING|FUNDAMENTAL TRANSITION|FOUNDATION HOLD|STRENGTH INVERSION|SUPPORTED HOLD|TRANSITION|STRENGTH HOLD)\n)",
    TEXT,
)

blocks: dict[str, str] = {}
for part in parts:
    lines = part.strip().split("\n")
    if len(lines) < 2:
        continue
    title = lines[0].strip()
    if len(lines) > 1 and lines[1].strip() in MOVE_TYPES:
        blocks[title] = part.strip()


def find_block(title: str) -> str:
    if title in blocks:
        return blocks[title]
    base = title.split("(")[0].strip()
    for k, v in blocks.items():
        if k == title or k.startswith(base) or base.startswith(k.split("(")[0].strip()):
            return v
    raise KeyError(f"Missing block: {title!r}")


def normalize_line(s: str) -> str:
    s = s.replace("\x7f", "• ").strip()
    s = re.sub(r"^•\s*", "• ", s)
    return s


def extract_section(raw: str, header: str, stop_headers: tuple[str, ...]) -> str:
    if stop_headers:
        stops = "|".join(re.escape(h) for h in stop_headers)
        pattern = rf"{re.escape(header)}\n(.*?)(?=\n(?:{stops})|\Z)"
    else:
        pattern = rf"{re.escape(header)}\n(.*)"
    m = re.search(pattern, raw, re.S | re.I)
    if not m:
        return ""
    return m.group(1).strip()


def format_paragraph(text: str) -> str:
    lines = [normalize_line(l) for l in text.split("\n")]
    lines = [l for l in lines if l and not l.startswith("Photo / video still")]
    lines = [l for l in lines if not re.match(r"^--- PAGE \d+ ---$", l)]
    # merge broken PDF lines into paragraphs
    merged: list[str] = []
    buf: list[str] = []
    for line in lines:
        if line.startswith("• "):
            if buf:
                merged.append(" ".join(buf))
                buf = []
            merged.append(line)
        elif re.match(r"^\d+ —", line) or re.match(r"^[0-9] —", line):
            if buf:
                merged.append(" ".join(buf))
                buf = []
            merged.append(line)
        elif line in ("hang", "straddle", "released", "rotation", "degrees", "invert hook", "leg hook", "strap hook", "armpit", "plank", "flag", "entry", "descent", "backlever", "frontlever", "nutcracker", "open", "straddle", "transfer", "reversed", "Thomas", "Meathook", "from two-arm", "Supported", "Inclined", "Near", "horizontal", "Full", "Tuck", "Slow", "tuck descent", "Straight", "Endurance", "Reps", "Target", "Ground", "Floor", "Low", "Wide", "45-degree", "90-degree", "Near", "Fluid", "Good", "Clean", "Full"):
            if merged and not merged[-1].endswith(":"):
                merged[-1] = merged[-1] + " " + line
            elif buf:
                buf.append(line)
            else:
                merged.append(line)
        else:
            buf.append(line)
    if buf:
        merged.append(" ".join(buf))
    return "\n\n".join(merged)


def format_progression(text: str) -> str:
    lines = [normalize_line(l) for l in text.split("\n") if l.strip()]
    lines = [l for l in lines if l not in ("Level", "Progression step — start here, build up")]
    lines = [l for l in lines if not re.match(r"^--- PAGE \d+ ---$", l)]

    steps: list[str] = []
    i = 0
    while i < len(lines):
        line = lines[i]
        if re.match(r"^\d+ —", line) or re.match(r"^0 —", line):
            title_parts = [line]
            i += 1
            while i < len(lines) and not re.match(r"^\d+ —", lines[i]) and not re.match(r"^0 —", lines[i]):
                title_parts.append(lines[i])
                i += 1
            # first part is level label, rest may be split title + body
            label = title_parts[0]
            rest = " ".join(title_parts[1:])
            steps.append(f"{label} {rest}".strip())
        else:
            i += 1
    return "\n".join(steps)


def format_grading_criteria(text: str) -> str:
    lines = [l.strip() for l in text.split("\n")]
    lines = [l for l in lines if l and l not in ("Grade", "Standard", "What the video must show")]
    lines = [l for l in lines if not re.match(r"^--- PAGE \d+ ---$", l)]

    entries: list[str] = []
    i = 0
    while i < len(lines):
        s = lines[i]
        if re.match(r"^[A-F]$", s) or re.match(r"^ [A-F]$", s):
            letter = s.strip()
            i += 1
            label = ""
            if i < len(lines) and not re.match(r"^[A-F]$", lines[i]):
                # label line like "Clean hold" — not continuation of criteria
                candidate = lines[i]
                if len(candidate) < 40 and not candidate.endswith("."):
                    label = candidate
                    i += 1
            criteria_parts: list[str] = []
            while i < len(lines) and not re.match(r"^[A-F]$", lines[i]):
                if not re.match(r"^--- PAGE \d+ ---$", lines[i]):
                    criteria_parts.append(lines[i])
                i += 1
            criteria = " ".join(criteria_parts)
            if label:
                entries.append(f"{letter} — {label}\n{criteria}")
            else:
                entries.append(f"{letter}\n{criteria}")
        else:
            i += 1
    return "\n\n".join(entries)


def parse_move_details(raw: str) -> str:
    body = raw.split("\n", 2)[-1] if "\n" in raw else raw
    sections: list[str] = []

    prereq = re.search(r"Prerequisite: (.+?)(?:\n Photo|\nHARD RULE|\nTarget position)", body, re.S | re.I)
    if prereq:
        sections.append("Prerequisite: " + " ".join(prereq.group(1).split()))

    if re.search(r"HARD RULE", body, re.I):
        sections.append(
            "HARD RULE: Bent elbows cap the grade at D. Arms dead straight throughout entry, hold, and exit."
        )

    target = extract_section(
        body,
        "Target position",
        ("Key technical cues", "Progression ladder", "Grading criteria"),
    )
    if target:
        sections.append("TARGET POSITION\n" + format_paragraph(target))

    cues = extract_section(
        body,
        "Key technical cues",
        ("Progression ladder", "Grading criteria"),
    )
    if cues:
        formatted = format_paragraph(cues)
        formatted = re.sub(r"(?m)^(?!\s*• )", "• ", formatted) if "•" not in formatted else formatted
        # ensure bullet lines
        cue_lines = []
        for line in formatted.split("\n\n"):
            line = line.strip()
            if not line:
                continue
            if not line.startswith("•"):
                line = "• " + line
            cue_lines.append(line)
        sections.append("KEY TECHNICAL CUES\n" + "\n".join(cue_lines))

    progression = extract_section(body, "Progression ladder — ground to apparatus", ("Grading criteria",))
    if progression:
        sections.append("PROGRESSION LADDER — GROUND TO APPARATUS\n" + format_progression(progression))

    grading = extract_section(body, "Grading criteria", ())
    if grading:
        # Keep grades after page breaks; stop before the next move block.
        grading = re.split(
            r"\n[^\n]+\n (?:CONDITIONING|FUNDAMENTAL TRANSITION|FOUNDATION HOLD|"
            r"STRENGTH INVERSION|SUPPORTED HOLD|TRANSITION|STRENGTH HOLD)\n",
            grading,
        )[0]
        formatted = format_grading_criteria(grading)
        if formatted:
            sections.append("GRADING CRITERIA\n" + formatted)

    text = "\n\n".join(sections)
    text = re.sub(r"\n{3,}", "\n\n", text)
    text = re.sub(r"entry, hold, and exit\.\s*\nentry, hold, and exit\.", "entry, hold, and exit.", text)
    return text.strip()


def short_description(raw: str, move_title: str) -> str:
    prereq = re.search(r"Prerequisite: (.+?)(?:\n Photo|\nHARD RULE|\nTarget position)", raw, re.S | re.I)
    if prereq:
        return ("Prerequisite: " + " ".join(prereq.group(1).split()))[:300]
    return move_title


def ts_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace("`", "\\`")


GLOBAL_INTRO = """GRADING SCALE
A — Mastered: Safe to progress to the next skill.
B — Proficient: Solid foundation. Minor refinements before progression.
C — Developing: Technique forming. Continue drilling before progression.
D — Emerging: Early stage. Regress to progression ladder. Bent elbows cap here on apparatus moves.
F — Not demonstrated: Return to prerequisites.

VIDEO SUBMISSION REQUIREMENTS
• Full body visible from entry through exit — no partial clips.
• Single continuous take — no editing between attempts.
• Minimum 720p. Natural or studio lighting preferred.
• For holds: side-on angle, camera at mid-body.
• For transitions: side-on angle captures rotation most clearly.
• One submission per move per grading period.

THOMAS NOTE: All Thomas variations use one-hand-on-both-straps grip. The free arm extends away from the body.

UNIVERSAL ELBOW RULE: Bent elbows cap the grade at D on every hold and transition (not conditioning moves)."""

lines = [
    "export type CurriculumMove = {",
    "  name: string;",
    "  description: string;",
    "  details?: string;",
    "};",
    "",
    "export type CurriculumGrade = {",
    "  gradeNumber: number;",
    "  name: string;",
    "  description: string;",
    "  moves: CurriculumMove[];",
    "};",
    "",
    "/**",
    " * Circus Foundations — from circus_grading_standards_5.pdf",
    " */",
    "export const strapsAHolicsCurriculum: CurriculumGrade[] = [",
]

for grade in GRADES:
    lines.append("  {")
    lines.append(f'    gradeNumber: {grade["gradeNumber"]},')
    lines.append(f'    name: {json.dumps(grade["name"])},')
    lines.append(f'    description: {json.dumps(grade["description"])},')
    lines.append("    moves: [")
    for i, move_title in enumerate(grade["moves"]):
        raw = find_block(move_title)
        details = parse_move_details(raw)
        if grade["gradeNumber"] == 101 and i == 0:
            details = GLOBAL_INTRO + "\n\n" + details
        desc = short_description(raw, move_title)
        lines.append("      {")
        lines.append(f"        name: {json.dumps(move_title)},")
        lines.append(f"        description: {json.dumps(desc)},")
        lines.append(f"        details: `{ts_escape(details)}`,")
        lines.append("      },")
    lines.append("    ],")
    lines.append("  },")

lines.append("];")
lines.append("")

out_path = ROOT / "src" / "data" / "straps-a-holics.ts"
out_path.write_text("\n".join(lines), encoding="utf-8")
print(f"Wrote {out_path} ({out_path.stat().st_size} bytes)")
