"""Package the tracked skill files as full or slim archives."""

import argparse
from pathlib import Path
import re
import shutil
import subprocess
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
SLIM_FILES = {
    "SKILL.md",
    "README.md",
    "LICENSE",
    "package.json",
    "package-lock.json",
}
SLIM_PREFIXES = (
    "agents/",
    "references/",
    "scripts/check-screen-output.mjs",
    "scripts/static-server.mjs",
    "scripts/verify-skill.mjs",
    "assets/systems/",
    "assets/examples/standard-shanghai-pudong-smart-city/",
)


def slim_file(relative: Path) -> bool:
    value = relative.as_posix()
    return value in SLIM_FILES or any(value.startswith(prefix) for prefix in SLIM_PREFIXES)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--slim", action="store_true", help="omit nonessential example projects")
    args = parser.parse_args()

    skill_text = (ROOT / "SKILL.md").read_text(encoding="utf-8")
    match = re.search(r"(?m)^name:\s*([a-z0-9-]+)\s*$", skill_text)
    if not match:
        raise SystemExit("SKILL.md is missing a valid name")
    name = match.group(1)

    result = subprocess.run(
        ["git", "ls-files", "-z"],
        cwd=ROOT,
        capture_output=True,
        check=True,
    )
    paths = {
        path
        for raw in result.stdout.split(b"\0")
        if raw
        for path in (Path(raw.decode("utf-8")),)
        if path.parts[0] != "dist"
    }
    paths.add(Path(__file__).relative_to(ROOT))
    if args.slim:
        paths = {path for path in paths if slim_file(path)}

    DIST.mkdir(exist_ok=True)
    zip_path = DIST / f"{name}{'-slim' if args.slim else ''}.zip"
    with ZipFile(zip_path, "w", compression=ZIP_DEFLATED, compresslevel=9) as archive:
        for relative in sorted(paths):
            source = ROOT / relative
            if not source.is_file() or source.is_symlink():
                raise SystemExit(f"Missing or unsupported file: {relative}")
            archive.write(source, f"{name}/{relative.as_posix()}")
        for system in sorted((ROOT / "assets" / "systems").iterdir()):
            if system.is_dir() and (system / "assets").is_dir():
                archive.writestr(f"{name}/assets/systems/{system.name}/assets/", b"")

    with ZipFile(zip_path) as archive:
        bad_file = archive.testzip()
        if bad_file:
            raise SystemExit(f"Archive check failed: {bad_file}")
        for required in ("SKILL.md", "agents/openai.yaml"):
            if f"{name}/{required}" not in archive.namelist():
                raise SystemExit(f"Archive is missing {required}")

    if args.slim:
        print(f"Created {zip_path} ({len(paths)} files)")
    else:
        skill_path = DIST / f"{name}.skill"
        shutil.copyfile(zip_path, skill_path)
        print(f"Created {zip_path} and {skill_path} ({len(paths)} files)")


if __name__ == "__main__":
    main()
