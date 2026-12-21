#!/usr/bin/env python3
"""Read-only sync of docs, images, blueprints, notices, and live demo for the Vedetta website.

Two modes:
1. Filesystem mode (used by scripts/cf_build.sh on Cloudflare Pages):
   python scripts/sync_docs.py --from-dir ..
   Reads directly from the checked-out repository (docs/, blueprints/, NOTICE, THIRD_PARTY_NOTICES.md).
2. Git ref mode (used locally when working outside the Vedetta repo):
   python scripts/sync_docs.py
   Reads read-only from origin/main and origin/gh-pages of VEDETTA_REPO.
"""

from __future__ import annotations

import argparse
import os
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# Local git mode: set VEDETTA_REPO to a clone of Sived80/vedetta (optional VEDETTA_LOGO for the logo).
DEFAULT_REPO = Path(os.environ["VEDETTA_REPO"]) if os.environ.get("VEDETTA_REPO") else None
DEFAULT_LOGO = Path(os.environ["VEDETTA_LOGO"]) if os.environ.get("VEDETTA_LOGO") else None
DOCS_DIR = ROOT / "src" / "content" / "docs"
PUBLIC_DIR = ROOT / "public"
ASSETS_DIR = ROOT / "src" / "assets"
GITHUB_BLOB = "https://github.com/Sived80/vedetta/blob/main/"

# Source doc filename in docs/ -> (output path under src/content/docs, title, description)
DOC_MAP: dict[str, tuple[str, str, str]] = {
    "INSTALLATION.md": (
        "start/installation.md",
        "Installation (Home Assistant App)",
        "Install Vedetta on Home Assistant OS or Supervised in a few minutes.",
    ),
    "HOW_IT_WORKS.md": (
        "start/how-it-works.md",
        "How Vedetta works",
        "How Vedetta discovers, tracks, and explains every device on your network.",
    ),
    "DOCKER.md": (
        "docker.md",
        "Docker Compose guide",
        "Run Vedetta alongside Home Assistant Container with its own login and automatic cards setup.",
    ),
    "RECOGNITION.md": (
        "guides/recognition.md",
        "Device recognition",
        "How weak clues are weighed together into names, brands, types, and certainty scores.",
    ),
    "NETWORKS.md": (
        "guides/networks.md",
        "Networks and VLANs",
        "Follow devices across subnets and VLANs behind your router.",
    ),
    "NETWORK_DOCTOR.md": (
        "guides/network-doctor.md",
        "Network doctor",
        "Automatic checks for duplicate addresses, shared outages, restart loops, and slow gateways.",
    ),
    "TROUBLESHOOTING.md": (
        "guides/troubleshooting.md",
        "Troubleshooting",
        "Common questions, first-day expectations, and how to fix scan or discovery issues.",
    ),
    "DASHBOARD_CARDS.md": (
        "home-assistant/dashboard-cards.md",
        "Dashboard cards (1.3)",
        "Add the Vedetta overview and radar cards to your Home Assistant dashboards — no Marketplace needed.",
    ),
    "HOME_ASSISTANT.md": (
        "home-assistant/integration.md",
        "Home Assistant events & integration",
        "Turn on events, notifications, and registry sharing with Home Assistant.",
    ),
    "HA_NETWORKS.md": (
        "home-assistant/ha-networks.md",
        "Networks from Home Assistant",
        "Import device information from Home Assistant integrations without probing remote networks.",
    ),
    "MQTT.md": (
        "home-assistant/mqtt.md",
        "MQTT",
        "Share selected devices with Home Assistant via MQTT discovery.",
    ),
    "PRIVACY.md": (
        "reference/privacy.md",
        "Privacy & permissions",
        "No cloud, no accounts, no telemetry, read-only defaults, and masked encrypted exports.",
    ),
    "TESTING.md": (
        "reference/testing.md",
        "How Vedetta is tested",
        "Automated tests, virtual LAN scenarios, real-network replays, and signed container images.",
    ),
    "ROADMAP.md": (
        "reference/roadmap.md",
        "Roadmap & releases",
        "What shipped in every Vedetta release and what is planned next.",
    ),
    "DEVELOPMENT.md": (
        "reference/development.md",
        "Development & languages",
        "Contribute fixes, teach Vedetta a device, or translate the interface into your language.",
    ),
    "ARCHITECTURE.md": (
        "reference/architecture.md",
        "Architecture",
        "Module layers, data flow, storage, and frontend structure of Vedetta.",
    ),
}

DOC_ROUTES: dict[str, str] = {
    name: "/" + out_rel.removesuffix(".md") + "/" for name, (out_rel, _, _) in DOC_MAP.items()
}


class SourceReader:
    """Unified read-only reader over either a checked-out repo dir or git refs."""

    def __init__(self, from_dir: Path | None, git_repo: Path | None, git_ref: str = "origin/main"):
        self.from_dir = from_dir
        self.git_repo = git_repo
        self.git_ref = git_ref

    def read_bytes(self, rel_path: str, ref: str | None = None) -> bytes:
        if self.from_dir is not None and ref is None:
            return (self.from_dir / rel_path).read_bytes()
        if self.git_repo is None:
            raise FileNotFoundError(f"Cannot read {rel_path} without a git repo.")
        target_ref = ref or self.git_ref
        proc = subprocess.run(
            ["git", "-C", str(self.git_repo), "show", f"{target_ref}:{rel_path}"],
            check=True,
            capture_output=True,
        )
        return proc.stdout

    def read_text(self, rel_path: str) -> str:
        return self.read_bytes(rel_path).decode("utf-8")

    def list_dir(self, rel_dir: str) -> list[str]:
        if self.from_dir is not None:
            d = self.from_dir / rel_dir
            return sorted(p.name for p in d.iterdir() if p.is_file())
        assert self.git_repo is not None
        proc = subprocess.run(
            ["git", "-C", str(self.git_repo), "ls-tree", "--name-only", f"{self.git_ref}:{rel_dir}"],
            check=True,
            capture_output=True,
            text=True,
        )
        return [line.strip() for line in proc.stdout.splitlines() if line.strip()]

    def has_demo_ref(self, demo_file: Path | None) -> bool:
        if demo_file is not None and demo_file.exists():
            return True
        if self.git_repo is None:
            return False
        proc = subprocess.run(
            ["git", "-C", str(self.git_repo), "rev-parse", "--verify", "origin/gh-pages"],
            capture_output=True,
        )
        return proc.returncode == 0


def convert_github_alerts(text: str) -> str:
    mapping = {
        "NOTE": "note",
        "TIP": "tip",
        "IMPORTANT": "caution",
        "WARNING": "caution",
        "CAUTION": "danger",
    }
    lines = text.splitlines()
    out: list[str] = []
    i = 0
    while i < len(lines):
        m = re.match(r"^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$", lines[i])
        if m:
            kind = mapping[m.group(1)]
            out.append(f":::{kind}")
            i += 1
            while i < len(lines) and lines[i].startswith(">"):
                content = re.sub(r"^>\s?", "", lines[i])
                out.append(content)
                i += 1
            out.append(":::")
            out.append("")
        else:
            out.append(lines[i])
            i += 1
    return "\n".join(out)


def rewrite_links(text: str) -> str:
    """Rewrite relative GitHub doc links to clean root-relative routes.
    BASE_PATH prefixing is applied automatically at build time by rehypeBasePrefix in astro.config.mjs.
    """
    text = re.sub(r"^\s*\[←\s*Back to the README\]\([^)]+\)\s*$\n?", "", text, flags=re.MULTILINE)

    def map_target(target: str) -> str:
        if target.startswith(("http://", "https://", "#", "mailto:")):
            return target
        path_part, sep, frag = target.partition("#")
        anchor = f"#{frag}" if sep else ""

        if path_part.startswith("images/"):
            return f"/{path_part}"
        if path_part.startswith("../docs/images/"):
            return f"/{path_part.removeprefix('../docs/')}"

        clean_name = path_part.removeprefix("./").removeprefix("docs/")
        if clean_name in DOC_ROUTES:
            return f"{DOC_ROUTES[clean_name]}{anchor}"

        if path_part in ("../README.md", "README.md"):
            return f"/{anchor}"
        if path_part in (
            "../LICENSE",
            "LICENSE",
            "../NOTICE",
            "NOTICE",
            "../THIRD_PARTY_NOTICES.md",
            "THIRD_PARTY_NOTICES.md",
        ):
            return "/reference/license/"
        if path_part.startswith("../"):
            return f"{GITHUB_BLOB}{path_part.removeprefix('../')}{anchor}"
        return target

    def repl_md(m: re.Match[str]) -> str:
        prefix, label, url = m.group(1), m.group(2), m.group(3)
        return f"{prefix}[{label}]({map_target(url)})"

    text = re.sub(r"(!?)\[([^\]]*)\]\(([^)\s]+)\)", repl_md, text)

    def repl_html_attr(m: re.Match[str]) -> str:
        attr, quote, url = m.group(1), m.group(2), m.group(3)
        return f"{attr}={quote}{map_target(url)}{quote}"

    text = re.sub(r"\b(src|srcset)=(['\"])(images/[^'\"]+)\2", repl_html_attr, text)
    return text


def prepare_doc(raw: str, title: str, description: str) -> str:
    raw = raw.lstrip("\ufeff").replace("\r\n", "\n")
    raw = re.sub(r"^#\s+[^\n]+\n+", "", raw, count=1)
    raw = convert_github_alerts(raw)
    raw = rewrite_links(raw)
    esc_title = title.replace('"', '\\"')
    esc_desc = description.replace('"', '\\"')
    frontmatter = f'---\ntitle: "{esc_title}"\ndescription: "{esc_desc}"\n---\n\n'
    return frontmatter + raw.strip() + "\n"


def normalize_demo_charset(html_bytes: bytes) -> str:
    """Ensure <meta charset="utf-8"> and OpenGraph/Twitter meta tags sit inside the first 1024 bytes of <head>."""
    html = html_bytes.decode("utf-8")
    html = re.sub(r'<meta\s+charset=["\']utf-8["\']\s*/?>\s*', "", html, count=1, flags=re.IGNORECASE)
    meta_block = (
        '\n  <meta charset="utf-8">'
        '\n  <meta name="description" content="Try Vedetta live in your browser: 46 invented household devices, light and dark themes, nothing to install. 100% local Home Assistant network radar.">'
        '\n  <meta property="og:type" content="website">'
        '\n  <meta property="og:title" content="Vedetta — Interactive Live Demo">'
        '\n  <meta property="og:description" content="Explore 46 invented household devices right in your browser — light or dark, desktop or phone, zero install.">'
        '\n  <meta property="og:image" content="https://sived80.github.io/vedetta/images/social-preview.png">'
        '\n  <meta name="twitter:card" content="summary_large_image">'
        '\n  <meta name="twitter:title" content="Vedetta — Interactive Live Demo">'
        '\n  <meta name="twitter:description" content="Explore 46 invented household devices right in your browser — zero install, no cloud.">'
        '\n  <meta name="twitter:image" content="https://sived80.github.io/vedetta/images/social-preview.png">'
        '\n  <link rel="canonical" href="https://sived80.github.io/vedetta/demo/">'
    )
    if 'property="og:image"' not in html:
        return re.sub(r"(<head[^>]*>)", lambda m: m.group(1) + meta_block, html, count=1, flags=re.IGNORECASE)
    return re.sub(r"(<head[^>]*>)", r'\1\n  <meta charset="utf-8">', html, count=1, flags=re.IGNORECASE)


def sync_images(reader: SourceReader) -> int:
    img_out = PUBLIC_DIR / "images"
    img_out.mkdir(parents=True, exist_ok=True)
    files = reader.list_dir("docs/images")
    for name in files:
        data = reader.read_bytes(f"docs/images/{name}")
        (img_out / name).write_bytes(data)
        if name.startswith("icon-") and name.endswith(".svg"):
            svg = data.decode("utf-8")
            svg = re.sub(r"<text\b[^>]*>.*?</text>", "", svg, flags=re.DOTALL)
            svg = svg.replace('height="104" viewBox="0 0 120 104"', 'height="76" viewBox="0 0 120 76"')
            (img_out / f"{name.removesuffix('.svg')}-clean.svg").write_text(svg, encoding="utf-8")
    return len(files)


def sync_logo() -> None:
    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    # Prefer existing logo already committed inside website/src/assets/
    existing = ASSETS_DIR / "vedetta-logo.svg"
    if not existing.exists() and DEFAULT_LOGO is not None and DEFAULT_LOGO.exists():
        shutil.copyfile(DEFAULT_LOGO, existing)
    if existing.exists():
        shutil.copyfile(existing, PUBLIC_DIR / "favicon.svg")


def sync_demo(reader: SourceReader, demo_file: Path | None) -> bool:
    demo_out = PUBLIC_DIR / "demo"
    demo_out.mkdir(parents=True, exist_ok=True)
    if demo_file is not None and demo_file.exists():
        (demo_out / "index.html").write_text(
            normalize_demo_charset(demo_file.read_bytes()), encoding="utf-8"
        )
        return True
    if reader.has_demo_ref(None):
        raw = reader.read_bytes("index.html", ref="origin/gh-pages")
        (demo_out / "index.html").write_text(normalize_demo_charset(raw), encoding="utf-8")
        return True
    return False


def sync_blueprints(reader: SourceReader) -> int:
    bp_out = PUBLIC_DIR / "blueprints"
    bp_out.mkdir(parents=True, exist_ok=True)
    files = reader.list_dir("blueprints/automation/vedetta")
    for name in files:
        (bp_out / name).write_bytes(reader.read_bytes(f"blueprints/automation/vedetta/{name}"))
    return len(files)


def sync_docs(reader: SourceReader) -> int:
    for src_name, (out_rel, title, desc) in DOC_MAP.items():
        raw = reader.read_text(f"docs/{src_name}")
        target = DOCS_DIR / out_rel
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(prepare_doc(raw, title, desc), encoding="utf-8")
    return len(DOC_MAP)


def sync_license(reader: SourceReader) -> None:
    notice = reader.read_text("NOTICE").lstrip("\ufeff").replace("\r\n", "\n").strip()
    third_party = (
        reader.read_text("THIRD_PARTY_NOTICES.md").lstrip("\ufeff").replace("\r\n", "\n").strip()
    )
    third_party = re.sub(r"^#\s+[^\n]+\n+", "", third_party, count=1)
    third_party = re.sub(r"^(#{2,5})\s+", lambda m: "#" + m.group(1) + " ", third_party, flags=re.MULTILINE)
    third_party = rewrite_links(third_party)

    content = f"""---
title: "License, NOTICE & third-party notices"
description: "Complete licensing terms for Vedetta, its additional terms, MIT contributions, brand assets, and website stack."
---

:::note[Summary]
- **Vedetta (from 1.0.4 onwards)** is licensed under **GPL-3.0-only** with additional terms in `NOTICE` (attribution required, modified versions must be marked as different, and the **Vedetta** name and logo cannot be used for modified versions).
- **Versions up to 1.0.3** and the **Czech (`cs`) and French (`fr`) translations** keep their **MIT License** notices.
- **This website** is built with **Astro**, **Starlight**, and **Pagefind** (all **MIT License**) — static HTML only, zero external trackers.
- Full license text: [LICENSE on GitHub]({GITHUB_BLOB}LICENSE).
:::

## NOTICE (additional terms & contributor notices)

```text
{notice}
```

## Third-party notices

{third_party}

## Website stack

- **Astro** & **Starlight** — MIT License
- **Pagefind** (local offline search index) — MIT License
- **Brand names** are used strictly to describe detected devices; Vedetta is not affiliated with any vendor.
- **Live demo & screenshots** contain invented data only; no user export is ever published.
"""
    target = DOCS_DIR / "reference" / "license.md"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8")


def check_languages(reader: SourceReader) -> tuple[list[str], list[str], list[str]]:
    """Compare website locales in astro.config.mjs against vedetta/app/locales/."""
    try:
        if reader.from_dir is not None:
            loc_dir = reader.from_dir / "vedetta" / "app" / "locales"
            app_langs = sorted(p.name for p in loc_dir.iterdir() if p.is_dir()) if loc_dir.exists() else []
        else:
            app_langs = sorted(reader.list_dir("vedetta/app/locales"))
    except Exception:
        return [], [], []

    astro_cfg = (ROOT / "astro.config.mjs").read_text(encoding="utf-8")
    m = re.search(r"locales:\s*\{(.*?)\n\s*\},", astro_cfg, flags=re.DOTALL)
    site_langs: list[str] = []
    if m:
        site_langs = sorted(set(re.findall(r"lang:\s*'([a-z]{2})'", m.group(1))))

    missing_on_site = sorted(set(app_langs) - set(site_langs))
    extra_on_site = sorted(set(site_langs) - set(app_langs))
    return app_langs, missing_on_site, extra_on_site


def main() -> None:
    parser = argparse.ArgumentParser(description="Sync Vedetta docs into the Starlight website.")
    parser.add_argument(
        "--from-dir",
        type=Path,
        default=None,
        help="Read directly from a checked-out Sived80/vedetta directory (used in GitHub Actions).",
    )
    parser.add_argument(
        "--demo-file",
        type=Path,
        default=None,
        help="Optional path to a demo index.html file (e.g., checked out from gh-pages).",
    )
    args = parser.parse_args()

    if args.from_dir is not None:
        from_dir = args.from_dir.resolve()
        if not (from_dir / "docs").exists():
            raise SystemExit(f"docs/ directory not found in: {from_dir}")
        reader = SourceReader(from_dir=from_dir, git_repo=None)
    else:
        repo = DEFAULT_REPO
        if repo is None or not repo.exists():
            raise SystemExit("Set VEDETTA_REPO to a clone of Sived80/vedetta, or pass --from-dir.")
        reader = SourceReader(from_dir=None, git_repo=repo)

    sync_logo()
    img_n = sync_images(reader)
    demo_ok = sync_demo(reader, args.demo_file)
    bp_n = sync_blueprints(reader)
    doc_n = sync_docs(reader)
    sync_license(reader)
    demo_msg = "demo updated" if demo_ok else "demo skipped (kept existing)"
    print(f"Synced: {doc_n} docs, {img_n} images, {bp_n} blueprints, logo, license, {demo_msg}.")
    app_langs, missing, extra = check_languages(reader)
    if app_langs:
        if not missing and not extra:
            print(f"Languages aligned with Vedetta app: {', '.join(app_langs)}")
        else:
            print(f"Languages check — app: {', '.join(app_langs)}")
            if missing:
                print(f"  MISSING on website: {', '.join(missing)}")
            if extra:
                print(f"  EXTRA on website: {', '.join(extra)}")


if __name__ == "__main__":
    main()
