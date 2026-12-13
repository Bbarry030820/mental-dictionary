#!/usr/bin/env python3
"""Lightweight local server for the Mental Dictionary web search UI."""

from __future__ import annotations

import argparse
import json
import re
import shutil
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
IGNORED_DIRS = {".git", ".agents", ".github", "node_modules", "__pycache__", "_site"}
STATIC_FILES = ("index.html", "styles.css", "app.js", "README.md")
README_LINK_RE = re.compile(r"^\|\s*([^|]+?)\s*\|\s*\[[^\]]+\]\(([^)]+\.md)\)")


def format_domain(path: Path) -> str:
    raw = path.parts[0] if len(path.parts) > 1 else path.stem
    if len(raw) <= 3:
        return raw.upper()
    return " ".join(part.capitalize() for part in re.split(r"[-_\s]+", raw) if part)


def readme_domain_map() -> dict[str, str]:
    mapping: dict[str, str] = {}
    readme = ROOT / "README.md"
    if not readme.is_file():
        return mapping

    for line in readme.read_text(encoding="utf-8").splitlines():
        match = README_LINK_RE.match(line.strip())
        if not match:
            continue
        domain = match.group(1).replace("**", "").strip()
        rel_path = match.group(2).removeprefix("./")
        mapping[rel_path] = domain
    return mapping


def discover_markdown_files() -> list[dict[str, str]]:
    domain_labels = readme_domain_map()
    files: list[dict[str, str]] = []

    for path in sorted(ROOT.rglob("*.md")):
        rel = path.relative_to(ROOT)
        if rel.name.lower() == "readme.md":
            continue
        if any(part.startswith(".") or part in IGNORED_DIRS for part in rel.parts):
            continue

        rel_posix = rel.as_posix()
        files.append(
            {
                "domain": domain_labels.get(rel_posix) or format_domain(rel),
                "path": rel_posix,
            }
        )

    return files


class DictionaryHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self) -> None:
        clean_path = self.path.split("?", 1)[0]
        if clean_path in ("/api/files", "/manifest.json"):
            payload = json.dumps({"files": discover_markdown_files()}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return

        super().do_GET()


def build_site(output_dir: Path) -> None:
    target = output_dir.resolve()
    if target == ROOT:
        raise ValueError("Output directory must not be the repository root.")

    if target.exists():
        shutil.rmtree(target)
    target.mkdir(parents=True, exist_ok=True)

    for filename in STATIC_FILES:
        src = ROOT / filename
        if src.is_file():
            shutil.copy2(src, target / filename)

    files = discover_markdown_files()
    for entry in files:
        rel_path = Path(entry["path"])
        dest = target / rel_path
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / rel_path, dest)

    (target / "manifest.json").write_text(
        json.dumps({"files": files}, indent=2) + "\n",
        encoding="utf-8",
    )
    (target / ".nojekyll").write_text("", encoding="utf-8")
    print(f"Built static site in {target} ({len(files)} markdown file(s)).")


def main() -> None:
    parser = argparse.ArgumentParser(description="Serve or build the Mental Dictionary search UI.")
    parser.add_argument("--host", default="127.0.0.1", help="Host interface to bind (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Port to listen on (default: 8000)")
    parser.add_argument("--open", action="store_true", help="Open the search page in your default browser")
    parser.add_argument("--build", metavar="DIR", help="Build a static site bundle into DIR (e.g. _site)")
    args = parser.parse_args()

    if args.build:
        build_site(Path(args.build))
        return

    url = f"http://{args.host}:{args.port}"
    server = ThreadingHTTPServer((args.host, args.port), DictionaryHandler)
    print(f"Mental Dictionary search UI running at {url}")
    print("Press Ctrl+C to stop.")

    if args.open:
        webbrowser.open(url)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
