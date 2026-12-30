"""Offline package checks using only the Python standard library."""

import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "web-design-master"
manifest = json.loads((ROOT / "manifest.sha256.json").read_text(encoding="utf-8-sig"))
paths = [entry["path"] for entry in manifest]
assert len(paths) == len(set(paths)), "Duplicate paths in manifest"
actual = {p.relative_to(SKILL).as_posix() for p in SKILL.rglob("*") if p.is_file()}
assert set(paths) == actual, "Manifest coverage does not match package files"
for entry in manifest:
    rel = Path(entry["path"])
    assert not rel.is_absolute() and ".." not in rel.parts, "Unsafe manifest path"
    assert hashlib.sha256((SKILL / rel).read_bytes()).hexdigest() == entry["sha256"]
print(f"PASS: {len(actual)} files and SHA-256 hashes")

entrypoint = (SKILL / "SKILL.md").read_text(encoding="utf-8")
frontmatter = entrypoint.split("---", 2)
assert len(frontmatter) == 3 and not frontmatter[0].strip(), "Missing front matter"
meta = dict(line.split(":", 1) for line in frontmatter[1].strip().splitlines())
assert meta["name"].strip() == SKILL.name
assert 1 <= len(meta["description"].strip()) <= 1024
assert set(meta) == {"name", "description"}
assert len(entrypoint.splitlines()) < 500
print("PASS: entry point metadata and size")

for md in [*SKILL.rglob("*.md"), *ROOT.glob("*.md")]:
    content = md.read_text(encoding="utf-8")
    for target in re.findall(r"\[[^\]]+\]\(([^\s)]+)\)", content):
        if "://" in target or target.startswith("#"):
            continue
        assert (md.parent / target.split("#", 1)[0]).exists(), f"Broken link: {md.name} -> {target}"
    assert "\ufffd" not in content, f"Unicode replacement character: {md.name}"
print("PASS: relative Markdown links and UTF-8 text")

for name in ("README.md", "README.fa.md", "SOURCES.md", "CHANGELOG.md", "LICENSE"):
    assert (ROOT / name).is_file()
assert "ه‌ی" in (SKILL / "references" / "localization-and-rtl.md").read_text(encoding="utf-8")
print("PASS: documentation and Persian localization marker")
