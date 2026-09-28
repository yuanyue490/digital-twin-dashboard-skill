"""Package the tracked skill files as ZIP and .skill archives."""

from pathlib import Path
import re
import shutil
import subprocess
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"


def main() -> None:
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

    DIST.mkdir(exist_ok=True)
    zip_path = DIST / f"{name}.zip"
    skill_path = DIST / f"{name}.skill"
    with ZipFile(zip_path, "w", compression=ZIP_DEFLATED, compresslevel=9) as archive:
        for relative in sorted(paths):
            source = ROOT / relative
            if not source.is_file() or source.is_symlink():
                raise SystemExit(f"Missing or unsupported file: {relative}")
            archive.write(source, f"{name}/{relative.as_posix()}")

    shutil.copyfile(zip_path, skill_path)
    with ZipFile(zip_path) as archive:
        bad_file = archive.testzip()
        if bad_file:
            raise SystemExit(f"Archive check failed: {bad_file}")
        for required in ("SKILL.md", "agents/openai.yaml"):
            if f"{name}/{required}" not in archive.namelist():
                raise SystemExit(f"Archive is missing {required}")

    print(f"Created {zip_path} and {skill_path} ({len(paths)} files)")


if __name__ == "__main__":
    main()
