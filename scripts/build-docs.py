#!/usr/bin/env python3
"""
==============================================================================
build-docs.py — Zero-Dependency AWS re:Invent Living Documentation Compiler
Compiles curated annual AWS re:Invent Launch Broadcasts (<YEAR>/announcements/)
and L000-L400 Deep-Dive Sessions (<YEAR>/<Session Folder>/) into a Vision 2500
static GitHub Pages Command Deck (while keeping 00 - Compendium/ internal only).
==============================================================================
"""

import html
import json
import re
import textwrap
import urllib.parse
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DOCS_SITE_DIR = ROOT_DIR / "docs" / "site"
SITE_DIR = ROOT_DIR / "_site"
CATALOG_DIR = SITE_DIR / "catalog"

FAMILIES = {
    "Agentic AI": {
        "icon": "🤖",
        "desc": "Autonomous agents, Bedrock AgentCore, multi-agent orchestration, and frontier reasoning models.",
        "keywords": ["agent", "agentic", "agentcore", "bedrock", "model", "llm", "reasoning", "mcp", "multi-agent"],
    },
    "Security": {
        "icon": "🛡️",
        "desc": "Zero-trust agent identity, Cedar policy boundaries, IAM least privilege, and compliance.",
        "keywords": ["secur", "iam", "identity", "guardrail", "zero-trust", "policy", "kms", "compliance", "threat"],
    },
    "Data & Analytics": {
        "icon": "🗄️",
        "desc": "Data foundations for AI, Iceberg lakehouses, zero-ETL pipelines, vector/graph stores, and streaming.",
        "keywords": ["data", "lake", "lakehouse", "s3", "iceberg", "glue", "redshift", "analytics", "vector", "knowledge"],
    },
    "Compute & Serverless": {
        "icon": "⚡",
        "desc": "Nitro/Firecracker micro-VMs, Lambda, EKS containers, and custom AWS AI silicon (Trainium/Inferentia).",
        "keywords": ["lambda", "serverless", "eks", "ecs", "container", "compute", "nitro", "trainium", "inferentia", "ec2"],
    },
    "Networking & Edge": {
        "icon": "🌐",
        "desc": "VPC Lattice, PrivateLink, global edge delivery, resilient multi-region routing, and low-latency APIs.",
        "keywords": ["vpc", "network", "privatelink", "lattice", "cloudfront", "route53", "edge", "gateway", "dns"],
    },
    "Modernization & DevEx": {
        "icon": "🏗️",
        "desc": "Modernizing legacy systems for AI with AI, spec-driven SDLC, IaC, CI/CD, and observability.",
        "keywords": ["moderniz", "devex", "developer", "keynote", "sdlc", "observability", "migration", "refactor", "iac"],
    },
    "Leadership & Value": {
        "icon": "💰",
        "desc": "Two-pizza agentic team topologies, FinOps, unit economics, and predicting/proving AI ROI.",
        "keywords": ["leader", "team", "value", "roi", "finops", "predicting", "proving", "cost", "strategy", "org"],
    },
}

_MERMAID_DIAGRAM_COUNTER = 0

HTML_TAG_PATTERN = re.compile(
    r"</?(?:details|summary|b|strong|i|em|u|code|pre|kbd|span|sub|sup|br|hr|div|"
    r"table|thead|tbody|tr|th|td|a|img|ul|ol|li|blockquote|mark|p|small|del|ins)"
    r"(?:\s+[^<>]*)?/?>",
    re.IGNORECASE,
)


def slugify(text: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9]+", "-", text.strip().lower()).strip("-")
    return s or "section"


def get_family_for_session(name: str, text_hint: str = "") -> str:
    """Classify a session or module into one of the 7 Architecture Families."""
    haystack = f"{name} {text_hint}".lower()
    # Explicit priority checks for multi-keyword titles
    if "secur" in haystack or "iam" in haystack or "guardrail" in haystack:
        return "Security"
    if "data foundation" in haystack or "lakehouse" in haystack or "analytics" in haystack:
        return "Data & Analytics"
    if "moderniz" in haystack or "developer keynote" in haystack or "devex" in haystack:
        return "Modernization & DevEx"
    if "value" in haystack or "roi" in haystack or "team" in haystack or "leader" in haystack:
        return "Leadership & Value"
    for fam, data in FAMILIES.items():
        if any(kw in haystack for kw in data["keywords"]):
            return fam
    return "Agentic AI"


def extract_level(name: str) -> str:
    m = re.search(r"\b(L\d{3})\b", name, re.IGNORECASE)
    return m.group(1).upper() if m else "L300"


def format_level_label(level: str, compact: bool = False) -> str:
    """Format L100-L500 cleanly and render L000 as Keynote (No Level)."""
    norm = (level or "").strip().upper()
    if norm == "L000":
        return "Keynote" if compact else "Keynote (No Level)"
    return norm or "L300"


def extract_clean_session_title(dir_name: str, meta: dict, body: str = "") -> str:
    """Prefer explicit curated title, else strip raw 'Day-N__LXXX - ' directory prefixes."""
    if meta.get("title"):
        return str(meta["title"]).strip()
    heading_m = re.search(r"^#\s+(?:Day-\d+\s+L\d{3}\s*[—–-]\s*)?(.+)", body, re.MULTILINE)
    if heading_m:
        return heading_m.group(1).strip()
    stripped = re.sub(r"^(?:Day-\d+__)?(?:L\d{3}\s*-\s*)?", "", dir_name.strip(), flags=re.IGNORECASE).strip()
    return stripped or dir_name.strip()


def derive_timeless_topic_slug(year: str, clean_title: str, explicit_id: str = "") -> str:
    """Derive a day-agnostic, level-invariant canonical slug so in-place level upgrades keep stable URLs."""
    if explicit_id:
        trimmed = re.sub(rf"^(?:session|topic)-{re.escape(year)}-", "", explicit_id.strip(), flags=re.IGNORECASE)
        cleaned = re.sub(r"^(?:day-\d+-)+(?:l\d{3}-)?", "", trimmed, flags=re.IGNORECASE)
        return slugify(cleaned or clean_title)
    title_no_prefix = re.sub(r"^(?:Day-\d+__?)?(?:L\d{3}\s*[-—–:]?\s*)?", "", clean_title, flags=re.IGNORECASE).strip()
    return slugify(title_no_prefix or clean_title)


def clean_code_content(code: str) -> str:
    """Strip leading/trailing blank lines while preserving column indentation."""
    lines = code.splitlines()
    while lines and not lines[0].strip():
        lines.pop(0)
    while lines and not lines[-1].strip():
        lines.pop()
    return "\n".join(lines)


def sanitize_mermaid(content: str) -> str:
    """Quote unquoted Mermaid node/edge labels containing special tokens."""
    def repl_curly(m):
        inner = m.group(1).strip()
        if inner.startswith('"') and inner.endswith('"'):
            return m.group(0)
        clean = inner.replace('"', "'")
        return f'{{"{clean}"}}'

    content = re.sub(r"\{([^{}\n]*[\(\)\?=][^{}\n]*)\}", repl_curly, content)

    def repl_edge(m):
        arr = m.group(1)
        lbl = m.group(2).strip()
        if lbl.startswith('"') and lbl.endswith('"'):
            return m.group(0)
        clean = lbl.replace('"', "'")
        return f'{arr}|"{clean}"|'

    content = re.sub(r"(-->|-.->|==>)\|([^|\n]*[\(\)\[\]][^|\n]*)\|", repl_edge, content)
    return content


def classify_code_block(lang: str, code: str) -> tuple[str, str, str]:
    """Classify fenced code blocks into semantic badges matching DSA Gate 14."""
    raw_lang = (lang or "").strip().lower()
    code_stripped = code.strip()

    code_lang_map = {
        "python": ("⚡ Python 3.12+ Implementation", "dna-label-code", "python"),
        "py": ("⚡ Python 3.12+ Implementation", "dna-label-code", "python"),
        "bash": ("⚡ Shell Automation Script", "dna-label-code", "bash"),
        "sh": ("⚡ Shell Automation Script", "dna-label-code", "bash"),
        "zsh": ("⚡ Shell Automation Script", "dna-label-code", "bash"),
        "yaml": ("⚡ Declarative Cloud / IaC YAML", "dna-label-code", "yaml"),
        "yml": ("⚡ Declarative Cloud / IaC YAML", "dna-label-code", "yaml"),
        "json": ("⚡ Policy / Schema JSON", "dna-label-code", "json"),
        "hcl": ("⚡ Terraform / OpenTofu HCL", "dna-label-code", "hcl"),
        "terraform": ("⚡ Terraform / OpenTofu HCL", "dna-label-code", "hcl"),
        "sql": ("⚡ Lakehouse / Analytics SQL", "dna-label-code", "sql"),
        "typescript": ("⚡ TypeScript CDK Implementation", "dna-label-code", "typescript"),
        "ts": ("⚡ TypeScript CDK Implementation", "dna-label-code", "typescript"),
        "javascript": ("⚡ JavaScript Implementation", "dna-label-code", "javascript"),
        "js": ("⚡ JavaScript Implementation", "dna-label-code", "javascript"),
    }
    if raw_lang in code_lang_map:
        return code_lang_map[raw_lang]

    explicit_semantic = {
        "tree": ("🌳 Structural Hierarchy & Topology", "dna-label-tree", "plaintext"),
        "ascii-tree": ("🌳 Structural Hierarchy & Topology", "dna-label-tree", "plaintext"),
        "matrix": ("📐 Monospace Reference Matrix", "dna-label-matrix", "plaintext"),
        "table": ("📐 Monospace Reference Matrix", "dna-label-matrix", "plaintext"),
        "box": ("📐 Monospace Reference Matrix", "dna-label-matrix", "plaintext"),
        "memory": ("🧬 Runtime Plane & Boundary Layout", "dna-label-memory", "plaintext"),
        "layout": ("🧬 Runtime Plane & Boundary Layout", "dna-label-memory", "plaintext"),
        "trace": ("⏱️ Execution Trace & Telemetry Flow", "dna-label-trace", "plaintext"),
        "sim": ("⏱️ Execution Trace & Telemetry Flow", "dna-label-trace", "plaintext"),
        "blueprint": ("📜 Architecture Blueprint", "dna-label-blueprint", "plaintext"),
        "pseudo": ("📜 Architecture Blueprint", "dna-label-blueprint", "plaintext"),
        "spec": ("📋 Technical Specification & Contract", "dna-label-spec", "plaintext"),
        "math": ("📋 Technical Specification & Contract", "dna-label-spec", "plaintext"),
    }
    if raw_lang in explicit_semantic:
        return explicit_semantic[raw_lang]

    c_lower = code_stripped.lower()
    if any(c in code_stripped for c in ["/  \\", "/ \\", "/   \\", "├──", "└──", "│  ", "│   ├──"]):
        return "🌳 Structural Hierarchy & Topology", "dna-label-tree", "plaintext"

    if any(b in code_stripped for b in ["┌", "╔", "╒", "+---", "+==="]) or (code_stripped.count("|") >= 6 and "-+-" in code_stripped):
        return "📐 Monospace Reference Matrix", "dna-label-matrix", "plaintext"

    if re.search(r"^(step \d+|phase \d+|t=\d+|round \d+)", c_lower, re.MULTILINE):
        return "⏱️ Execution Trace & Telemetry Flow", "dna-label-trace", "plaintext"

    if any(sig in c_lower for sig in ["control plane", "data plane", "trust boundary", "vpc", "──►", "⇄"]):
        return "🧬 Runtime Plane & Boundary Layout", "dna-label-memory", "plaintext"

    return "📋 Technical Specification & Contract", "dna-label-spec", "plaintext"


def resolve_markdown_link(link_text: str, url: str, anchor_registry: dict[str, str]) -> str:
    """Resolve Markdown links into in-page SPA anchors or safe external targets."""
    clean_url = urllib.parse.unquote(url.strip())

    if clean_url.isdigit():
        return f"{link_text} ({clean_url})"

    if clean_url.startswith("file://") or "/Users/" in clean_url:
        return f"<code>{html.escape(link_text)}</code>"

    if "github.com/vadde/re-Invent" in clean_url and any(kw in clean_url for kw in ["/blob/", "/tree/"]):
        return f"<code>{html.escape(link_text)}</code>"

    if clean_url.startswith("#"):
        return f'<a href="{html.escape(clean_url)}" class="internal-link">{link_text}</a>'

    if clean_url.startswith(("http://", "https://")):
        return f'<a href="{html.escape(url)}" target="_blank" rel="noopener">{link_text}</a>'

    # Map local .md / .py references to known anchors or clean code tags
    stem_match = re.search(r"([a-zA-Z0-9_-]+)\.(?:md|py)(?:#[^\s)]*)?$", clean_url)
    if stem_match:
        stem = stem_match.group(1)
        if stem in anchor_registry:
            return f'<a href="#{anchor_registry[stem]}" class="internal-link">{link_text}</a>'
        return f"<code>{html.escape(link_text)}</code>"

    return f"<span>{link_text}</span>"


def inline_formatting(text: str, anchor_registry: dict[str, str]) -> str:
    """Format inline bold, italic, code, links while preserving valid HTML tags."""
    if not text:
        return ""

    code_inlines = []

    def save_inline_code(m):
        idx = len(code_inlines)
        code_inlines.append(f"<code>{html.escape(m.group(1))}</code>")
        return f"__INLINE_CODE_{idx}__"

    text = re.sub(r"`([^`]+)`", save_inline_code, text)

    saved_html_tags = []

    def save_html_tag(m):
        idx = len(saved_html_tags)
        saved_html_tags.append(m.group(0))
        return f"__HTML_TAG_{idx}__"

    text = HTML_TAG_PATTERN.sub(save_html_tag, text)

    text = text.replace("<=", "≤").replace(">=", "≥")
    text = text.replace("<", "&lt;").replace(">", "&gt;")

    # Convert genuine inline LaTeX ($...$ containing math commands) to \(...\) so currency pairs like '$1 / $3' never trigger KaTeX
    text = re.sub(
        r"(?<!\\)\$([^$\n]{1,64}?\\(?:to|rightarrow|leftarrow|cdot|times|frac|text|approx|le|ge|sum|prod|alpha|beta|gamma|delta)[^$\n]{0,64}?)\$",
        r"\\(\1\\)",
        text,
    )

    text = re.sub(r"\*\*\*([^*]+)\*\*\*", r"<strong><em>\1</em></strong>", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", text)
    text = re.sub(r"(?<!\w)_([^_]+)_(?!\w)", r"<em>\1</em>", text)

    def repl_link(m):
        return resolve_markdown_link(m.group(1), m.group(2), anchor_registry)

    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", repl_link, text)

    for idx, tag in enumerate(saved_html_tags):
        text = text.replace(f"__HTML_TAG_{idx}__", tag)

    for idx, c_html in enumerate(code_inlines):
        text = text.replace(f"__INLINE_CODE_{idx}__", c_html)

    return text


def render_markdown(text: str, anchor_registry: dict[str, str] | None = None) -> str:
    """Zero-dependency Markdown-to-HTML compiler matching portal markup."""
    if not text:
        return ""
    if anchor_registry is None:
        anchor_registry = {}

    # Strip legacy nav footers if present
    text = re.sub(r"(?m)^---\s*\n+#+\s*(?:🧭|🔗).*?(?=\Z|\n#)", "", text, flags=re.DOTALL)
    text = re.sub(r"(?m)^#+\s*(?:🧭|🔗).*?(?=\Z|\n#)", "", text, flags=re.DOTALL)
    text = re.sub(r"(?m)^---\s*$\s*\Z", "", text)

    blocks = []

    def save_code_block(m):
        global _MERMAID_DIAGRAM_COUNTER
        lang = m.group(1).strip() if m.group(1) else "text"
        code = m.group(2)
        idx = len(blocks)
        if lang.lower() == "mermaid":
            _MERMAID_DIAGRAM_COUNTER += 1
            diag_id = f"mermaid-diagram-{_MERMAID_DIAGRAM_COUNTER}"
            escaped_mermaid = sanitize_mermaid(code.strip())
            block_html = f'''<div class="canvas-container" id="canvas-{diag_id}">
              <div class="canvas-header-bar">
                <span class="canvas-type-tag">AWS Architecture · Flow Execution</span>
                <div class="canvas-controls-group">
                  <button class="canvas-tool-btn zoom-out-btn" title="Zoom Out">−</button>
                  <span class="zoom-level-badge">100%</span>
                  <button class="canvas-tool-btn zoom-in-btn" title="Zoom In">+</button>
                  <button class="canvas-tool-btn zoom-reset-btn" title="Reset Zoom">⟲</button>
                  <button class="canvas-tool-btn fullscreen-btn" title="View Fullscreen Theater">⛶</button>
                </div>
              </div>
              <div class="canvas-viewport">
                <div class="canvas-content-surface">
                  <pre class="mermaid" id="{diag_id}">
{html.escape(escaped_mermaid)}
                  </pre>
                </div>
              </div>
              <div class="canvas-caption">Interactive system architecture &amp; execution flow</div>
            </div>'''
        else:
            cleaned_code = clean_code_content(code)
            badge_label, badge_class, code_lang = classify_code_block(lang, cleaned_code)
            block_html = f'''<div class="dna-skeleton-box">
              <div class="dna-skeleton-header">
                <span class="dna-label {badge_class}">{badge_label}</span>
                <span class="copy-wrap">
                  <button type="button" class="copy-btn" aria-label="Copy {html.escape(badge_label)} snippet">Copy</button>
                  <span class="copy-status-tip" role="status"></span>
                </span>
              </div>
              <div class="code-container">
                <pre><code class="language-{code_lang}">{html.escape(cleaned_code)}</code></pre>
              </div>
            </div>'''
        blocks.append(block_html)
        return f"\n\n__BLOCK_PLACEHOLDER_{idx}__\n\n"

    text = re.sub(r"```([a-zA-Z0-9_-]*)\n(.*?)```", save_code_block, text, flags=re.DOTALL)

    math_blocks = []

    def save_display_math(m):
        idx = len(math_blocks)
        math_content = m.group(1).strip()
        math_blocks.append(f'<div class="katex-display">$${math_content}$$</div>')
        return f"\n\n__MATH_PLACEHOLDER_{idx}__\n\n"

    text = re.sub(r"\$\$(.*?)\$\$", save_display_math, text, flags=re.DOTALL)

    # Line-by-line Markdown table parser
    raw_lines = text.split("\n")
    table_processed_lines = []
    i = 0
    n = len(raw_lines)
    while i < n:
        line = raw_lines[i]
        stripped = line.strip()
        if i + 1 < n and "|" in stripped and not stripped.startswith("__BLOCK_") and not stripped.startswith("__MATH_"):
            next_stripped = raw_lines[i + 1].strip()
            is_sep = bool(re.match(r"^[\|\-:\s]+$", next_stripped) and "-" in next_stripped and "|" in next_stripped)
            if is_sep:
                headers = [c.strip() for c in stripped.strip("|").split("|")]
                table_rows = []
                j = i + 2
                while j < n:
                    row_stripped = raw_lines[j].strip()
                    if not row_stripped or ("|" not in row_stripped and not row_stripped.startswith("|")):
                        break
                    protected = row_stripped.replace(r"\|", "__ESCAPED_PIPE__")
                    cells = [c.strip().replace("__ESCAPED_PIPE__", "|") for c in protected.strip("|").split("|")]
                    table_rows.append(cells)
                    j += 1

                t_html = ['<div class="table-wrapper"><table><thead><tr>']
                for h in headers:
                    t_html.append(f"<th>{inline_formatting(h, anchor_registry)}</th>")
                t_html.append("</tr></thead><tbody>")
                for r in table_rows:
                    t_html.append("<tr>")
                    for c in r:
                        t_html.append(f"<td>{inline_formatting(c, anchor_registry)}</td>")
                    t_html.append("</tr>")
                t_html.append("</tbody></table></div>")

                table_processed_lines.append("\n" + "".join(t_html) + "\n")
                i = j
                continue
        table_processed_lines.append(line)
        i += 1

    out_lines = []
    in_list = False
    list_type = None
    in_blockquote = False
    blockquote_lines = []
    details_stack = []

    def flush_blockquote():
        nonlocal in_blockquote, blockquote_lines
        if in_blockquote:
            content = "<br>".join(blockquote_lines)
            out_lines.append(f'<blockquote class="callout-glass">{content}</blockquote>')
            in_blockquote = False
            blockquote_lines = []

    for line in table_processed_lines:
        stripped = line.strip()

        if stripped.startswith(">"):
            b_text = stripped[1:].strip()
            if b_text:
                blockquote_lines.append(inline_formatting(b_text, anchor_registry))
            in_blockquote = True
            continue
        else:
            flush_blockquote()

        if in_list and not (stripped.startswith(("- ", "* ")) or re.match(r"^\d+\.\s", stripped)):
            out_lines.append(f"</{list_type}>")
            in_list = False
            list_type = None

        if not stripped:
            out_lines.append("")
            continue

        if stripped.startswith(("__BLOCK_PLACEHOLDER_", "__MATH_PLACEHOLDER_")):
            if details_stack and not details_stack[-1]["body_open"]:
                out_lines.append('<div class="md-details-body">')
                details_stack[-1]["body_open"] = True
            out_lines.append(stripped)
            continue

        if re.match(r"^(-{3,}|\*{3,}|_{3,})$", stripped):
            if details_stack and not details_stack[-1]["body_open"]:
                out_lines.append('<div class="md-details-body">')
                details_stack[-1]["body_open"] = True
            out_lines.append('<hr class="md-divider">')
            continue

        m_both = re.match(r"^<details(?:\s+([^>]*))?>\s*<summary(?:\s+[^>]*)?>(.*?)</summary>(.*)", stripped, re.IGNORECASE)
        if m_both:
            if in_list:
                out_lines.append(f"</{list_type}>")
                in_list = False
                list_type = None
            attrs = m_both.group(1) or ""
            open_attr = " open" if "open" in attrs.lower() else ""
            raw_title = m_both.group(2).strip()
            rest = m_both.group(3).strip()
            formatted_title = inline_formatting(raw_title, anchor_registry)
            out_lines.append(f'<details class="md-details"{open_attr}>')
            out_lines.append(
                f'<summary class="md-summary"><span class="md-summary-title">{formatted_title}</span>'
                f'<span class="md-summary-chevron">▶</span></summary>'
            )
            out_lines.append('<div class="md-details-body">')
            details_stack.append({"body_open": True})
            if rest:
                if rest.lower() == "</details>":
                    out_lines.append("</div>")
                    out_lines.append("</details>")
                    details_stack.pop()
                else:
                    out_lines.append(f'<p class="md-p">{inline_formatting(rest, anchor_registry)}</p>')
            continue

        m_details = re.match(r"^<details(?:\s+([^>]*))?>", stripped, re.IGNORECASE)
        if m_details:
            if in_list:
                out_lines.append(f"</{list_type}>")
                in_list = False
                list_type = None
            attrs = m_details.group(1) or ""
            open_attr = " open" if "open" in attrs.lower() else ""
            out_lines.append(f'<details class="md-details"{open_attr}>')
            details_stack.append({"body_open": False})
            continue

        m_summary = re.match(r"^<summary(?:\s+[^>]*)?>(.*?)</summary>", stripped, re.IGNORECASE)
        if m_summary:
            if in_list:
                out_lines.append(f"</{list_type}>")
                in_list = False
                list_type = None
            raw_title = m_summary.group(1).strip()
            formatted_title = inline_formatting(raw_title, anchor_registry)
            out_lines.append(
                f'<summary class="md-summary"><span class="md-summary-title">{formatted_title}</span>'
                f'<span class="md-summary-chevron">▶</span></summary>'
            )
            out_lines.append('<div class="md-details-body">')
            if details_stack:
                details_stack[-1]["body_open"] = True
            continue

        if stripped.lower() == "</details>" or stripped.lower().endswith("</details>"):
            if in_list:
                out_lines.append(f"</{list_type}>")
                in_list = False
                list_type = None
            if stripped.lower() != "</details>":
                before = stripped[:-10].strip()
                if before:
                    out_lines.append(f'<p class="md-p">{inline_formatting(before, anchor_registry)}</p>')
            if details_stack:
                info = details_stack.pop()
                if info["body_open"]:
                    out_lines.append("</div>")
            else:
                out_lines.append("</div>")
            out_lines.append("</details>")
            continue

        if details_stack and not details_stack[-1]["body_open"]:
            out_lines.append('<div class="md-details-body">')
            details_stack[-1]["body_open"] = True

        if stripped.startswith("#### "):
            out_lines.append(f'<h5 class="md-h5">{inline_formatting(stripped[5:], anchor_registry)}</h5>')
            continue
        if stripped.startswith("### "):
            out_lines.append(f'<h4 class="md-h4">{inline_formatting(stripped[4:], anchor_registry)}</h4>')
            continue
        if stripped.startswith("## "):
            out_lines.append(f'<h3 class="md-h3">{inline_formatting(stripped[3:], anchor_registry)}</h3>')
            continue
        if stripped.startswith("# "):
            out_lines.append(f'<h2 class="md-h2">{inline_formatting(stripped[2:], anchor_registry)}</h2>')
            continue

        if stripped.startswith(("- ", "* ")):
            if not in_list:
                out_lines.append('<ul class="md-list">')
                in_list = True
                list_type = "ul"
            out_lines.append(f"<li>{inline_formatting(stripped[2:], anchor_registry)}</li>")
            continue

        m_ol = re.match(r"^\d+\.\s+(.*)", stripped)
        if m_ol:
            if not in_list:
                out_lines.append('<ol class="md-list-ol">')
                in_list = True
                list_type = "ol"
            out_lines.append(f"<li>{inline_formatting(m_ol.group(1), anchor_registry)}</li>")
            continue

        if stripped.startswith(('<div class="table-wrapper">', "<table>", "</div>")):
            out_lines.append(line)
            continue

        out_lines.append(f'<p class="md-p">{inline_formatting(stripped, anchor_registry)}</p>')

    flush_blockquote()
    if in_list:
        out_lines.append(f"</{list_type}>")
    while details_stack:
        info = details_stack.pop()
        if info["body_open"]:
            out_lines.append("</div>")
        out_lines.append("</details>")

    result = "\n".join(out_lines)
    for idx, b_html in enumerate(blocks):
        result = result.replace(f"__BLOCK_PLACEHOLDER_{idx}__", b_html)
    for idx, m_html in enumerate(math_blocks):
        result = result.replace(f"__MATH_PLACEHOLDER_{idx}__", m_html)

    return result


def parse_python_module_meta(py_code: str) -> dict:
    """Extract docstring metadata and clean code body from Python reference modules."""
    meta = {
        "title": "",
        "level": "L300",
        "services": "",
        "summary": "",
        "code": re.sub(r'"""(.*?)"""\s*', "", py_code, count=1, flags=re.DOTALL).strip(),
    }
    match = re.search(r'"""(.*?)"""', py_code, re.DOTALL)
    if not match:
        return meta
    doc = match.group(1)
    for field, key in [("Title:", "title"), ("Topic:", "title"), ("Level:", "level"), ("Services:", "services"), ("Summary:", "summary")]:
        m = re.search(rf"{re.escape(field)}\s*(.+)", doc)
        if m and not meta[key]:
            meta[key] = m.group(1).strip()
    return meta


def _unquote_yaml_scalar(value: str) -> str:
    val = value.strip()
    if len(val) >= 2 and ((val[0] == '"' and val[-1] == '"') or (val[0] == "'" and val[-1] == "'")):
        return val[1:-1]
    return val


def parse_frontmatter(raw: str) -> tuple[dict, str]:
    """Parse stdlib-only YAML-lite frontmatter blocks without altering mid-doc horizontal rules."""
    cleaned = raw.lstrip("\ufeff")
    if not cleaned.startswith("---\n"):
        return {}, raw

    end_match = re.search(r"\n---\s*(?:\n|$)", cleaned[4:])
    if not end_match:
        return {}, raw

    fm_text = cleaned[4 : 4 + end_match.start()]
    body = cleaned[4 + end_match.end() :].lstrip("\n")

    meta: dict = {}
    lines = fm_text.splitlines()
    idx = 0
    while idx < len(lines):
        line = lines[idx]
        if not line.strip() or line.lstrip().startswith("#"):
            idx += 1
            continue
        m_key = re.match(r"^([a-zA-Z0-9_-]+):\s*(.*)$", line)
        if not m_key:
            idx += 1
            continue

        key = m_key.group(1).strip()
        rest = m_key.group(2).strip()

        if rest == "|":
            block_lines: list[str] = []
            idx += 1
            while idx < len(lines) and (lines[idx].startswith((" ", "\t")) or not lines[idx].strip()):
                block_lines.append(lines[idx])
                idx += 1
            meta[key] = textwrap.dedent("\n".join(block_lines)).strip()
            continue

        if not rest:
            items: list[str] = []
            idx += 1
            while idx < len(lines):
                nxt = lines[idx]
                m_item = re.match(r"^\s*-\s+(.*)$", nxt)
                if m_item:
                    items.append(_unquote_yaml_scalar(m_item.group(1)))
                    idx += 1
                elif not nxt.strip():
                    idx += 1
                else:
                    break
            meta[key] = items
            continue

        meta[key] = _unquote_yaml_scalar(rest)
        idx += 1

    return meta, body


def _parse_metrics_list(raw_metrics: list | str | None) -> list[tuple[str, str]]:
    """Convert `'Value | Label'` frontmatter entries into `(value, label)` pairs."""
    if not isinstance(raw_metrics, list):
        return []
    parsed: list[tuple[str, str]] = []
    for entry in raw_metrics:
        if "|" in str(entry):
            val, lbl = str(entry).split("|", 1)
            parsed.append((val.strip(), lbl.strip()))
    return parsed


def _parse_speakers_list(raw_speakers: list | str | None) -> list[dict[str, str]]:
    """Parse frontmatter speakers into `[{'name': ..., 'title': ...}]`, keeping titles optional."""
    if not raw_speakers:
        return []
    if isinstance(raw_speakers, str):
        items = [s.strip() for s in raw_speakers.split(",") if s.strip()]
    elif isinstance(raw_speakers, list):
        items = [str(s).strip() for s in raw_speakers if str(s).strip()]
    else:
        return []

    parsed: list[dict[str, str]] = []
    for entry in items:
        if "|" in entry:
            name_part, title_part = entry.split("|", 1)
            parsed.append({"name": name_part.strip(), "title": title_part.strip()})
            continue
        m_paren = re.match(r"^(.+?)\s*\(([^)]+)\)\s*$", entry)
        if m_paren:
            parsed.append({"name": m_paren.group(1).strip(), "title": m_paren.group(2).strip()})
            continue
        parsed.append({"name": entry, "title": ""})
    return parsed


def _render_speaker_pills(speakers: list[dict[str, str]], *, detailed: bool = False) -> str:
    """Render uniform warm-amber speaker pills across Broadcasts and Sessions."""
    if not speakers:
        return ""
    if not detailed:
        names = " · ".join(sp["name"] for sp in speakers)
        tooltip = " | ".join(
            f"{sp['name']} ({sp['title']})" if sp["title"] else sp["name"] for sp in speakers
        )
        return (
            f'<span class="speaker-pill" title="{html.escape(tooltip)}">'
            f"🎤 {html.escape(names)}</span>"
        )
    pills = []
    for sp in speakers:
        role_html = (
            f' <span class="speaker-role">· {html.escape(sp["title"])}</span>'
            if sp["title"]
            else ""
        )
        pills.append(
            f'<span class="speaker-pill speaker-pill-detail">'
            f'🎤 <strong>{html.escape(sp["name"])}</strong>{role_html}</span>'
        )
    return "".join(pills)


def _load_dispatch_catalog(
    anchor_registry: dict[str, str],
    folder_name: str,
    default_format: str,
) -> list[dict]:
    """Compile frontmatter-driven dispatches (keynotes or broadcast briefs) from <YEAR>/<folder_name>/*.md."""
    year_dirs = sorted(
        [d for d in ROOT_DIR.iterdir() if d.is_dir() and re.match(r"^\d{4}$", d.name)],
        reverse=True,
    )
    items: list[dict] = []
    for ydir in year_dirs:
        year = ydir.name
        target_dir = ydir / folder_name
        if not target_dir.is_dir():
            continue
        for md_file in sorted(target_dir.glob("*.md")):
            if md_file.name.lower() == "readme.md" or "_internal" in md_file.parts:
                continue
            raw = md_file.read_text(encoding="utf-8")
            meta, body = parse_frontmatter(raw)
            if not meta or meta.get("type", "announcement") not in {"announcement", "keynote"}:
                continue
            ann_format = str(meta.get("format") or ("keynote" if default_format == "keynote" else ("keynote" if str(meta.get("level") or "").upper() == "L000" else "brief"))).lower()
            if default_format == "keynote":
                ann_format = "keynote"
            elif ann_format == "keynote":
                continue

            ann_id = str(meta.get("id") or f"announce-{year}-{slugify(md_file.stem)}")
            anchor_registry[md_file.stem] = ann_id
            anchor_registry[ann_id] = ann_id
            linked_sessions = meta.get("linked_sessions", [])
            if isinstance(linked_sessions, str):
                linked_sessions = [s.strip() for s in linked_sessions.split(",") if s.strip()]
            clean_body = re.sub(r"(?m)^#\s+.+?\n+", "", body, count=1).strip()
            clean_body = re.sub(r"(?ms)^##\s*Agent Context Capsule.*?\Z", "", clean_body).strip()
            body_html = render_markdown(clean_body, anchor_registry) if clean_body else ""
            raw_launches: list[dict] = []
            if meta.get("launches_json"):
                try:
                    parsed_launches = json.loads(str(meta["launches_json"]))
                    if isinstance(parsed_launches, list):
                        raw_launches = [x for x in parsed_launches if isinstance(x, dict)]
                except json.JSONDecodeError:
                    raw_launches = []
            raw_simulator: dict = {}
            if meta.get("simulator_json"):
                try:
                    parsed_sim = json.loads(str(meta["simulator_json"]))
                    if isinstance(parsed_sim, dict):
                        raw_simulator = parsed_sim
                except json.JSONDecodeError:
                    raw_simulator = {}
            raw_pillars = meta.get("pillars", [])
            if isinstance(raw_pillars, str):
                raw_pillars = [p.strip() for p in raw_pillars.split(",") if p.strip()]
            raw_cross = meta.get("cross_links", [])
            if isinstance(raw_cross, str):
                raw_cross = [c.strip() for c in raw_cross.split(",") if c.strip()]
            items.append({
                "id": ann_id,
                "slug": f"{year}/{folder_name}/{md_file.name}",
                "format": ann_format,
                "year": str(meta.get("year") or year),
                "level": str(meta.get("level") or ("L000" if ann_format == "keynote" else "L300")).upper(),
                "title": str(meta.get("title") or md_file.stem.replace("_", " ").title()),
                "tagline": str(meta.get("tagline") or ""),
                "impact": str(meta.get("impact") or ("Keynote Stage" if ann_format == "keynote" else "Launch Broadcast")),
                "family": str(meta.get("family") or "Agentic AI"),
                "avatar": str(meta.get("avatar") or ""),
                "control_mode": str(meta.get("control_mode") or "On-the-Loop"),
                "services": str(meta.get("services") or "Cloud & AI"),
                "speakers": _parse_speakers_list(meta.get("speakers")),
                "read_time": str(meta.get("read_time") or "2 min"),
                "linked_sessions": linked_sessions,
                "cross_links": [c for c in raw_cross if "|" in str(c)],
                "pillars": [str(p) for p in raw_pillars if str(p).strip()],
                "launches": raw_launches,
                "simulator": raw_simulator,
                "metrics": _parse_metrics_list(meta.get("metrics")),
                "hook": str(meta.get("hook") or ""),
                "deltas": meta.get("deltas", []) if isinstance(meta.get("deltas"), list) else [],
                "linkedin_post": str(meta.get("linkedin_post") or ""),
                "x_post": str(meta.get("x_post") or ""),
                "agent_context": str(meta.get("agent_context") or ""),
                "body_html": body_html,
            })
    items.sort(key=lambda a: a["slug"])
    return items


def build_keynotes_catalog(anchor_registry: dict[str, str]) -> list[dict]:
    """Compile flagship Executive & Technical Keynotes from <YEAR>/keynotes/*.md."""
    return _load_dispatch_catalog(anchor_registry, "keynotes", "keynote")


def build_announcements_catalog(anchor_registry: dict[str, str]) -> list[dict]:
    """Compile Tier 2 Architecture Session Launch Broadcasts from <YEAR>/announcements/*.md."""
    return _load_dispatch_catalog(anchor_registry, "announcements", "brief")


def build_sessions_catalog(anchor_registry: dict[str, str]):
    """Compile all curated <YEAR>/<Session Folder>/ workbenches (excluding raw drafts, keynotes & broadcasts)."""
    year_dirs = sorted(
        [d for d in ROOT_DIR.iterdir() if d.is_dir() and re.match(r"^\d{4}$", d.name)],
        reverse=True,
    )
    ignored_dirs = {"announcements", "keynotes", "_internal"}
    ignored_md_names = {"session_highlights.md", "sessions_highlights.md", "raw_notes.md", "scratch.md"}

    sessions = []
    topics_index = []

    for ydir in year_dirs:
        year = ydir.name
        session_dirs = sorted(
            [d for d in ydir.iterdir() if d.is_dir() and d.name not in ignored_dirs and not d.name.startswith(".")]
        )
        for sdir in session_dirs:
            md_files = sorted([
                f for f in sdir.rglob("*.md")
                if "_internal" not in f.parts
                and f.name.lower() not in ignored_md_names
                and "highlights" not in f.name.lower()
            ])
            py_files = sorted([f for f in sdir.rglob("*.py") if "_internal" not in f.parts and "__pycache__" not in f.parts])
            if not md_files and not py_files:
                continue

            session_name = sdir.name
            overview_file = next((f for f in md_files if f.name.lower() in {"readme.md", "overview.md", "session.md"}), None)
            overview_raw_full = overview_file.read_text(encoding="utf-8") if overview_file else ""
            s_meta, overview_body = parse_frontmatter(overview_raw_full) if overview_file else ({}, "")

            clean_title = extract_clean_session_title(session_name, s_meta, overview_body)
            explicit_sid = str(s_meta.get("id") or "")
            topic_slug = derive_timeless_topic_slug(year, clean_title, explicit_sid)
            session_id = explicit_sid or f"session-{year}-{topic_slug}"
            anchor_registry[session_id] = session_id
            level = str(s_meta.get("level") or extract_level(session_name)).upper()
            family = str(s_meta.get("family") or get_family_for_session(session_name, overview_body[:600]))
            control_mode = str(s_meta.get("control_mode") or "On-the-Loop")
            services = str(s_meta.get("services") or family)
            read_time = str(s_meta.get("read_time") or "6 min")
            tldr = str(s_meta.get("tldr") or "")
            agent_context = str(s_meta.get("agent_context") or "")
            metrics = _parse_metrics_list(s_meta.get("metrics"))
            linked_anns = s_meta.get("linked_announcements", [])
            if isinstance(linked_anns, str):
                linked_anns = [a.strip() for a in linked_anns.split(",") if a.strip()]

            overview_html = render_markdown(overview_body, anchor_registry) if overview_body else ""
            modules_list = []

            for md_file in md_files:
                if md_file == overview_file:
                    continue
                raw = md_file.read_text(encoding="utf-8")
                m_meta, m_body = parse_frontmatter(raw)
                title_m = re.search(r"^#\s*(.+)", m_body, re.MULTILINE)
                title = str(m_meta.get("title") or (title_m.group(1).strip() if title_m else md_file.stem.replace("_", " ").title()))
                mod_id = f"topic-{year}-{topic_slug}-{slugify(md_file.stem)}"
                anchor_registry[md_file.stem] = mod_id
                mod_level = str(m_meta.get("level") or level).upper()
                modules_list.append({
                    "id": mod_id,
                    "title": title,
                    "badge": format_level_label(mod_level, compact=True),
                    "html": render_markdown(m_body, anchor_registry),
                    "code": "",
                    "services": str(m_meta.get("services") or services),
                })
                topics_index.append({
                    "id": mod_id,
                    "title": title,
                    "session": f"{year} · {clean_title}",
                    "year": year,
                    "level": mod_level,
                    "services": str(m_meta.get("services") or services),
                })

            for py_file in py_files:
                py_code = py_file.read_text(encoding="utf-8")
                meta = parse_python_module_meta(py_code)
                title = meta["title"] or py_file.stem.replace("_", " ").title()
                mod_id = f"topic-{year}-{topic_slug}-{slugify(py_file.stem)}"
                anchor_registry[py_file.stem] = mod_id
                py_level = (meta["level"] or level).upper()
                summary_html = f'<p class="md-p">{html.escape(meta["summary"])}</p>' if meta["summary"] else ""
                modules_list.append({
                    "id": mod_id,
                    "title": title,
                    "badge": format_level_label(py_level, compact=True),
                    "html": summary_html,
                    "code": meta["code"],
                    "services": meta["services"] or services,
                })
                topics_index.append({
                    "id": mod_id,
                    "title": title,
                    "session": f"{year} · {clean_title}",
                    "year": year,
                    "level": py_level,
                    "services": meta["services"] or services,
                })

            if overview_file:
                topics_index.append({
                    "id": session_id,
                    "title": clean_title,
                    "session": f"{year} · {family}",
                    "year": year,
                    "level": level,
                    "services": services,
                })

            sessions.append({
                "id": session_id,
                "slug": f"{year}/{topic_slug}",
                "year": str(s_meta.get("year") or year),
                "name": clean_title,
                "level": level,
                "level_label": format_level_label(level),
                "level_compact": format_level_label(level, compact=True),
                "family": family,
                "control_mode": control_mode,
                "services": services,
                "speakers": _parse_speakers_list(s_meta.get("speakers")),
                "read_time": read_time,
                "tldr": tldr,
                "linked_announcements": linked_anns,
                "metrics": metrics,
                "agent_context": agent_context,
                "overview_html": overview_html,
                "modules": modules_list,
            })

    return sessions, topics_index


BASE_PORTAL_URL = "https://vadde.github.io/re-Invent/"


def _safe_json_script(data: object) -> str:
    """Serialize JSON safely for inline <script type='application/json'> without HTML/script injection."""
    return (
        json.dumps(data, ensure_ascii=False)
        .replace("<", "\\u003c")
        .replace(">", "\\u003e")
        .replace("&", "\\u0026")
    )


def _render_copy_action(label: str, payload_id: str, css_class: str = "broadcast-btn", aria_label: str | None = None) -> str:
    """Render an accessible copy button paired with an out-of-button live status region."""
    aria_attr = f' aria-label="{html.escape(aria_label)}"' if aria_label else ""
    return (
        f'<span class="copy-wrap">'
        f'<button type="button" class="{css_class}" data-copy-payload="{html.escape(payload_id)}"{aria_attr}>'
        f"{html.escape(label)}</button>"
        f'<span class="copy-status-tip" role="status"></span>'
        f"</span>"
    )


def _render_ai_rules_capsule(
    title: str,
    filename: str,
    raw_md: str,
    payload_key: str,
    preview_htmls: dict[str, str],
    copy_payloads: dict[str, str],
    compact: bool = False,
    label_override: str | None = None,
) -> str:
    """Render a unified 1-click AI Rules Copy + Crisp Formatted File Viewer Preview capsule."""
    copy_payloads[payload_key] = raw_md
    html_key = f"html-{payload_key}"
    if html_key not in preview_htmls:
        preview_htmls[html_key] = render_markdown(raw_md, {})

    btn_cls = "broadcast-btn broadcast-btn-accent broadcast-btn-compact" if compact else "broadcast-btn broadcast-btn-accent"
    preview_cls = "broadcast-btn broadcast-btn-compact preview-trigger-btn" if compact else "broadcast-btn preview-trigger-btn"
    copy_label = label_override or ("🤖 AI Rules" if compact else "🤖 Copy AI Rules (.md)")
    preview_label = "👁" if compact else "👁 Preview Rules"
    preview_aria = f"Preview formatted Markdown rules for {title}"

    copy_btn = _render_copy_action(
        copy_label,
        payload_key,
        btn_cls,
        f"Copy structured AI Coding Rules (.md) for AGENTS.md, Cursor, Kiro, or Claude Code ({title})",
    )
    return (
        f'<span class="ai-rules-capsule">'
        f"{copy_btn}"
        f'<button type="button" class="{preview_cls}" data-preview-payload="{html.escape(payload_key)}" '
        f'data-preview-html="{html.escape(html_key)}" data-preview-filename="{html.escape(filename)}" '
        f'data-preview-title="{html.escape(title)}" data-preview-lang="markdown" '
        f'aria-label="{html.escape(preview_aria)}" title="{html.escape(preview_aria)}">{html.escape(preview_label)}</button>'
        f"</span>"
    )


def _build_executive_brief_md(
    title: str,
    subtitle: str,
    metrics: list[tuple[str, str]],
    bullets: list[str],
    canonical_url: str,
) -> str:
    """Synthesize a clean, platform-neutral Executive Brief (.md) for Slack, Notion, Email, or social."""
    lines: list[str] = [f"# {title}", ""]
    if subtitle:
        lines.extend([subtitle.strip(), ""])
    if metrics:
        lines.append("**Key Telemetry & Benchmarks**")
        for val, lbl in metrics[:4]:
            lines.append(f"- **{val}** — {lbl}")
        lines.append("")
    if bullets:
        lines.append("**Core Shifts & Proof Points**")
        for b in bullets[:5]:
            clean_b = re.sub(r"</?[^>]+>", "", str(b)).strip()
            if clean_b:
                lines.append(f"- {clean_b}")
        lines.append("")
    lines.append(f"Explore interactive deck: {canonical_url}")
    return "\n".join(lines).strip()


def _render_share_popover(
    pop_id: str,
    item_anchor: str,
    title: str,
    subtitle: str,
    brief_key: str,
    brief_preview_filename: str,
    copy_payloads: dict[str, str],
    preview_htmls: dict[str, str],
    compact: bool = False,
) -> str:
    """Render a native Popover Share & Executive Brief capsule tailored for Vision-2500 portals."""
    html_key = f"html-{brief_key}"
    if brief_key in copy_payloads and html_key not in preview_htmls:
        preview_htmls[html_key] = render_markdown(copy_payloads[brief_key], {})
    trig_cls = "broadcast-btn broadcast-btn-compact share-trigger-btn" if compact else "broadcast-btn share-trigger-btn"
    trig_label = "🔗 Share" if compact else "🔗 Share ▾"
    short_title = _short_mermaid_label(title, 34)
    return f'''<span class="share-popover-anchor">
  <button type="button" class="{trig_cls}" id="{html.escape(pop_id)}-trig" popovertarget="{html.escape(pop_id)}" aria-expanded="false" aria-controls="{html.escape(pop_id)}" title="Share live route, copy executive brief, or open system share">{html.escape(trig_label)}</button>
  <div id="{html.escape(pop_id)}" popover="auto" class="share-popover-panel anchored-overlay" aria-labelledby="{html.escape(pop_id)}-trig">
    <div class="share-popover-head">Share · {html.escape(short_title)}</div>
    <button type="button" class="share-item-btn" data-share-copy-link="{html.escape(item_anchor)}" data-share-close="{html.escape(pop_id)}">
      <span class="share-item-ico" aria-hidden="true">🔗</span>
      <span class="share-item-copy"><strong>Copy Live Route</strong><small>Exact current view &amp; active pillar filter</small></span>
    </button>
    <button type="button" class="share-item-btn" data-copy-payload="{html.escape(brief_key)}" data-share-close="{html.escape(pop_id)}">
      <span class="share-item-ico" aria-hidden="true">📋</span>
      <span class="share-item-copy"><strong>Copy Executive Brief (.md)</strong><small>Platform-neutral summary for Slack, Notion or teams</small></span>
    </button>
    <button type="button" class="share-item-btn" data-preview-payload="{html.escape(brief_key)}" data-preview-html="{html.escape(html_key)}" data-preview-filename="{html.escape(brief_preview_filename)}" data-preview-title="{html.escape(title)} — Executive Brief" data-preview-lang="markdown" data-share-close="{html.escape(pop_id)}">
      <span class="share-item-ico" aria-hidden="true">👁</span>
      <span class="share-item-copy"><strong>Preview Brief Document</strong><small>Inspect formatted summary before sending</small></span>
    </button>
    <button type="button" class="share-item-btn share-native-btn" data-native-share="{html.escape(item_anchor)}" data-share-title="{html.escape(title)}" data-share-text="{html.escape(subtitle[:160])}" data-share-close="{html.escape(pop_id)}" hidden>
      <span class="share-item-ico" aria-hidden="true">📤</span>
      <span class="share-item-copy"><strong>System Share Sheet…</strong><small>AirDrop, Messages, Mail &amp; apps</small></span>
    </button>
  </div>
</span>'''


def _render_keynote_simulator(ann_id: str, sim: dict) -> str:
    """Render an interactive grounded proof & latency/cost comparison panel for Keynotes."""
    tabs = sim.get("tabs", []) if isinstance(sim, dict) else []
    if not tabs:
        return ""
    first_tab = tabs[0]
    tabs_html = "".join(
        f'<button type="button" class="sim-tab-btn" role="tab" data-sim-tab="{html.escape(str(t.get("id", idx)))}" '
        f'aria-selected="{"true" if idx == 0 else "false"}">{html.escape(str(t.get("label", "")))}</button>'
        for idx, t in enumerate(tabs)
    )
    bars_html = "".join(
        f'''<div class="sim-bar-row">
              <div class="sim-bar-meta">
                <span class="sim-bar-name">{html.escape(str(b.get("name", "")))}</span>
                <span class="sim-bar-val">{html.escape(str(b.get("value", "")))}</span>
              </div>
              <div class="sim-bar-track"><div class="sim-bar-fill" style="width:{max(4, min(100, int(b.get("pct", 50))))}%"></div></div>
            </div>'''
        for b in first_tab.get("bars", [])
    )
    return f'''
    <section class="keynote-sim-deck" data-simulator-deck="{html.escape(ann_id)}" aria-label="{html.escape(str(sim.get("title", "Interactive Proof Explorer")))}">
      <div class="keynote-sim-header">
        <div>
          <h3 class="keynote-widget-title">🔬 {html.escape(str(sim.get("title", "Empirical Proof Explorer")))}</h3>
          <p class="keynote-widget-sub">{html.escape(str(sim.get("caption", "")))}</p>
        </div>
        <div class="sim-tab-strip" role="tablist">{tabs_html}</div>
      </div>
      <div class="keynote-sim-stage" role="tabpanel">
        <div class="sim-headline" data-sim-headline>{html.escape(str(first_tab.get("headline", "")))}</div>
        <div class="sim-bars-list" data-sim-bars>{bars_html}</div>
        <div class="sim-takeaway" data-sim-takeaway>{html.escape(str(first_tab.get("takeaway", "")))}</div>
      </div>
      <script type="application/json" class="keynote-sim-data">{_safe_json_script(sim)}</script>
    </section>'''


def _render_keynote_launch_deck(
    ann_id: str,
    pillars: list[str],
    launches: list[dict],
    copy_payloads: dict[str, str],
    preview_htmls: dict[str, str],
) -> str:
    """Render filterable Vision-2500 interactive Flip/Lens Launch Holo-Cards inside Keynotes."""
    if not launches:
        return ""
    ordered_pillars = list(pillars)
    for item in launches:
        p = str(item.get("pillar") or "").strip()
        if p and p not in ordered_pillars:
            ordered_pillars.append(p)

    pillar_counts: dict[str, int] = {}
    for item in launches:
        p = str(item.get("pillar") or "General").strip()
        pillar_counts[p] = pillar_counts.get(p, 0) + 1

    pillar_btns = [
        f'<button type="button" class="holo-pillar-btn" data-holo-pillar="all" aria-pressed="true">'
        f'All <span class="pill-count">({len(launches)})</span></button>'
    ]
    for p in ordered_pillars:
        cnt = pillar_counts.get(p, 0)
        if cnt:
            pillar_btns.append(
                f'<button type="button" class="holo-pillar-btn" data-holo-pillar="{html.escape(p)}" aria-pressed="false">'
                f'{html.escape(p)} <span class="pill-count">({cnt})</span></button>'
            )

    tiles_html: list[str] = []
    for idx, item in enumerate(launches):
        lid = slugify(str(item.get("id") or f"item-{idx}"))
        pillar = str(item.get("pillar") or "General").strip()
        status = str(item.get("status") or "Announcement").strip()
        title = str(item.get("title") or "").strip()
        metric = str(item.get("metric") or "").strip()
        front = str(item.get("front") or "").strip()
        mechanism = str(item.get("mechanism") or "").strip()
        solves = str(item.get("solves") or "").strip()
        rule = str(item.get("rule") or f"{title}: {solves}").strip()

        rule_key = f"payload-rule-{ann_id}-{idx}-{lid}"
        rule_md = (
            f"# {title}\n"
            f"- **Domain**: `{pillar}` · **Status**: `{status}`\n"
            f"- **Empirical Metric**: {metric}\n\n"
            f"## Architectural Mechanism\n{mechanism}\n\n"
            f"## Problem Solved\n{solves}\n\n"
            f"## AI Coding Directive\n> {rule}"
        )
        copy_payloads[rule_key] = (
            f"LAUNCH RULE — {title} ({pillar} · {status})\n"
            f"METRIC: {metric}\n"
            f"MECHANISM: {mechanism}\n"
            f"SOLVES: {solves}\n"
            f"AGENT_DIRECTIVE: {rule}"
        )
        rule_html_key = f"html-{rule_key}"
        preview_htmls[rule_html_key] = render_markdown(rule_md, {})

        search_blob = f"{title} {pillar} {status} {metric} {front} {mechanism} {solves}".lower()
        tile_rule_capsule = _render_ai_rules_capsule(
            title=title,
            filename=f"{lid}.rule.md",
            raw_md=copy_payloads[rule_key],
            payload_key=rule_key,
            preview_htmls=preview_htmls,
            copy_payloads=copy_payloads,
            compact=True,
            label_override="🤖 Rule",
        )
        tiles_html.append(f'''
        <article class="holo-launch-tile" data-pillar="{html.escape(pillar)}" data-search="{html.escape(search_blob)}">
          <header class="holo-tile-top">
            <div class="holo-tile-badges">
              <span class="holo-status-pill">{html.escape(status)}</span>
              <span class="holo-pillar-tag">{html.escape(pillar)}</span>
            </div>
            <h4 class="holo-tile-title">{html.escape(title)}</h4>
            <div class="holo-metric-pill">{html.escape(metric)}</div>
          </header>
          <div class="holo-tile-body">
            <div class="holo-lens-front">
              <p class="holo-front-copy">{html.escape(front)}</p>
            </div>
            <div class="holo-lens-back" hidden>
              <div class="holo-back-block"><span class="holo-back-label">⚙️ Mechanism</span><p>{html.escape(mechanism)}</p></div>
              <div class="holo-back-block"><span class="holo-back-label">🎯 Problem Solved</span><p>{html.escape(solves)}</p></div>
            </div>
          </div>
          <footer class="holo-tile-footer">
            <button type="button" class="holo-tile-flip-btn" aria-pressed="false">↻ Architecture &amp; Fix</button>
            {tile_rule_capsule}
          </footer>
        </article>''')

    return f'''
    <section class="keynote-launch-deck" data-launch-deck="{html.escape(ann_id)}" aria-label="Interactive Keynote Launches">
      <div class="holo-deck-toolbar">
        <div class="holo-deck-title-row">
          <div>
            <h3 class="keynote-widget-title">⚡ Interactive Keynote Matrix ({len(launches)} Curated Launches)</h3>
            <p class="keynote-widget-sub">Filter by architectural domain, search keywords, or flip any card for mechanism + 1-click Agent rule export.</p>
          </div>
          <div class="holo-deck-controls">
            <input type="search" class="holo-search-input" data-holo-search placeholder="Filter launches..." aria-label="Filter launches in this keynote">
            <button type="button" class="broadcast-btn broadcast-btn-accent broadcast-btn-compact" data-holo-flip-all aria-pressed="false">↻ Flip All</button>
            <span class="hero-tag holo-count-status" data-holo-count>{len(launches)} of {len(launches)} Shown</span>
          </div>
        </div>
        <div class="holo-pillar-bar" role="group" aria-label="Filter keynote launches by pillar">
          {''.join(pillar_btns)}
        </div>
      </div>
      <div class="holo-launch-grid">
        {''.join(tiles_html)}
      </div>
      <div class="holo-empty-filter" data-holo-empty hidden>No launches match this pillar &amp; keyword combination. Clear filter to inspect all {len(launches)} launches.</div>
    </section>'''


def _render_single_announcement_card(
    ann: dict,
    session_by_id: dict[str, dict],
    copy_payloads: dict[str, str],
    preview_htmls: dict[str, str],
) -> str:
    """Render one Broadcast or Vision-2500 Keynote Stage Card cleanly."""
    ann_id = ann["id"]
    panel_id = f"body-{ann_id}"
    is_keynote = ann.get("format") == "keynote"
    fam_icon = FAMILIES.get(ann["family"], {}).get("icon", "☁️")

    brief_key = f"payload-brief-{ann_id}"
    ctx_key = f"payload-context-{ann_id}"
    canonical_url = f"{BASE_PORTAL_URL}#{ann_id}"
    copy_payloads[brief_key] = _build_executive_brief_md(
        title=ann["title"],
        subtitle=ann.get("tagline") or ann["hook"],
        metrics=ann.get("metrics", []),
        bullets=ann.get("deltas", []),
        canonical_url=canonical_url,
    )

    metrics_html = "".join(
        f'<div class="metric-chip"><span class="metric-val">{html.escape(val)}</span><span class="metric-lbl">{html.escape(lbl)}</span></div>'
        for val, lbl in ann["metrics"]
    )
    deltas_html = "".join(
        f"<li>{inline_formatting(delta, {})}</li>" for delta in ann["deltas"]
    )

    cta_links = []
    quick_links = []
    for sid in ann["linked_sessions"]:
        target_s = session_by_id.get(sid)
        if target_s:
            cta_links.append(
                f'<a href="#{html.escape(sid)}" class="broadcast-cta">Explore Architecture Deep Dive →</a>'
            )
            quick_links.append(
                f'<a href="#{html.escape(sid)}" class="launch-link-chip" title="Jump to paired deep dive">🔬 Deep Dive →</a>'
            )
    for cl in ann.get("cross_links", []):
        target_id, label = [p.strip() for p in cl.split("|", 1)]
        if target_id:
            cta_links.append(
                f'<a href="#{html.escape(target_id)}" class="launch-link-chip">{html.escape(label)}</a>'
            )

    rules_file = f"{slugify(ann_id)}.rules.md"
    brief_file = f"{slugify(ann_id)}.brief.md"

    quick_ctx_capsule = ""
    full_ctx_capsule = ""
    if ann["agent_context"]:
        quick_ctx_capsule = _render_ai_rules_capsule(
            title=ann["title"],
            filename=rules_file,
            raw_md=ann["agent_context"],
            payload_key=ctx_key,
            preview_htmls=preview_htmls,
            copy_payloads=copy_payloads,
            compact=True,
        )
        full_ctx_capsule = _render_ai_rules_capsule(
            title=ann["title"],
            filename=rules_file,
            raw_md=ann["agent_context"],
            payload_key=ctx_key,
            preview_htmls=preview_htmls,
            copy_payloads=copy_payloads,
            compact=False,
        )

    quick_share = _render_share_popover(
        pop_id=f"share-quick-{ann_id}",
        item_anchor=f"#{ann_id}",
        title=ann["title"],
        subtitle=ann.get("tagline") or ann["hook"],
        brief_key=brief_key,
        brief_preview_filename=brief_file,
        copy_payloads=copy_payloads,
        preview_htmls=preview_htmls,
        compact=True,
    )
    full_share = _render_share_popover(
        pop_id=f"share-full-{ann_id}",
        item_anchor=f"#{ann_id}",
        title=ann["title"],
        subtitle=ann.get("tagline") or ann["hook"],
        brief_key=brief_key,
        brief_preview_filename=brief_file,
        copy_payloads=copy_payloads,
        preview_htmls=preview_htmls,
        compact=False,
    )
    action_buttons_html = f"{full_ctx_capsule}{full_share}"

    ann_lvl_lbl = format_level_label(ann["level"], compact=True)
    ann_full_lvl = format_level_label(ann["level"])
    ann_speaker_compact = _render_speaker_pills(ann.get("speakers", []), detailed=False)
    ann_speaker_detailed = _render_speaker_pills(ann.get("speakers", []), detailed=True)
    suggest_title = urllib.parse.quote_plus(f"Feedback: {ann['title']}")
    suggest_url = f"https://github.com/vadde/re-Invent/issues/new?title={suggest_title}"

    avatar_path = ann.get("avatar", "").strip()
    primary_speaker_name = ann["speakers"][0]["name"] if ann.get("speakers") else ann["title"]
    primary_speaker_title = ann["speakers"][0].get("title", "") if ann.get("speakers") else ""
    avatar_alt = f"{primary_speaker_name} — {primary_speaker_title}" if primary_speaker_title else primary_speaker_name

    teaser_metrics_html = "".join(
        f'<div class="keynote-teaser-chip"><strong>{html.escape(val)}</strong><span>{html.escape(lbl)}</span></div>'
        for val, lbl in ann["metrics"][:2]
    )
    keynote_sim_html = _render_keynote_simulator(ann_id, ann.get("simulator", {})) if is_keynote else ""
    keynote_deck_html = _render_keynote_launch_deck(ann_id, ann.get("pillars", []), ann.get("launches", []), copy_payloads, preview_htmls) if is_keynote else ""

    if is_keynote:
        avatar_block = (
            f'<img src="{html.escape(avatar_path)}" width="72" height="72" class="keynote-avatar" loading="eager" alt="{html.escape(avatar_alt)}">'
            if avatar_path
            else ""
        )
        co_speakers = ann.get("speakers", [])[1:]
        co_speaker_detailed = _render_speaker_pills(co_speakers, detailed=True) if co_speakers else ""
        return f'''
        <article class="broadcast-card keynote-card is-collapsed" id="{html.escape(ann_id)}" data-format="keynote" data-year="{html.escape(ann["year"])}" data-family="{html.escape(ann["family"])}" data-level="{html.escape(ann["level"])}" data-control-mode="{html.escape(ann["control_mode"])}" data-speaker-name="{html.escape(primary_speaker_name)}" data-speaker-role="{html.escape(primary_speaker_title)}" data-avatar="{html.escape(avatar_path)}" data-keynote-title="{html.escape(ann["title"])}">
          <header class="post-row-header keynote-card-header">
            <button type="button" class="post-expand-trigger keynote-stage-trigger" aria-expanded="false" aria-controls="keynote-spotlight-modal">
              <div class="post-trigger-top">
                <div class="broadcast-meta-row keynote-meta-row">
                  <span class="year-chip-tag">{html.escape(ann["year"])} · {html.escape(ann_lvl_lbl)}</span>
                  <span class="hero-tag">{fam_icon} {html.escape(ann["family"])}</span>
                </div>
                <span class="chapter-toggle-btn post-toggle-indicator" aria-hidden="true">Open Stage ↗</span>
              </div>
              <div class="keynote-impact-row">
                <span class="keynote-impact-pill">{html.escape(ann["impact"])}</span>
              </div>
              <div class="keynote-stage-identity">
                {avatar_block}
                <div class="keynote-stage-copy">
                  <div class="keynote-speaker-name">{html.escape(primary_speaker_name)}</div>
                  {f'<div class="keynote-speaker-role">{html.escape(primary_speaker_title)}</div>' if primary_speaker_title else ''}
                  <h2 class="broadcast-title keynote-title">{html.escape(ann["title"])}</h2>
                </div>
              </div>
              <div class="keynote-teaser-strip">{teaser_metrics_html}</div>
              <p class="post-teaser">{html.escape(ann.get("tagline") or ann["hook"])}</p>
            </button>
            <div class="post-row-quick-actions keynote-quick-bar" aria-label="Keynote quick actions">
              <span class="meta-inline-note">⚙️ {html.escape(ann["control_mode"])} · {html.escape(ann["read_time"])}</span>
              <div class="keynote-quick-btns">
                {quick_ctx_capsule}
                {quick_share}
                <a href="{html.escape(suggest_url)}" target="_blank" rel="noopener noreferrer" class="collab-link-chip" title="Suggest an edit or discuss on GitHub">💬 Discuss</a>
              </div>
            </div>
          </header>
          <div class="broadcast-expand-body keynote-expand-panel keynote-overlay-source" id="{html.escape(panel_id)}" data-keynote-origin="{html.escape(ann_id)}" hidden>
            <div class="keynote-expanded-banner">
              <div class="keynote-banner-copy">
                <div class="expanded-meta-strip">
                  <span class="year-chip-tag">{html.escape(ann_full_lvl)}</span>
                  <span class="control-mode-pill">⚙️ {html.escape(ann["control_mode"])}</span>
                  {co_speaker_detailed}
                </div>
                {f'<p class="keynote-banner-tagline">{html.escape(ann["tagline"])}</p>' if ann.get("tagline") else ''}
              </div>
            </div>
            <p class="broadcast-hook">{html.escape(ann["hook"])}</p>
            <div class="metrics-strip">{metrics_html}</div>
            {keynote_sim_html}
            {keynote_deck_html}
            <div class="broadcast-detail-drawer">
              <ul class="broadcast-deltas">{deltas_html}</ul>
              <div class="broadcast-services-row"><strong>Services &amp; Primitives:</strong> {html.escape(ann["services"])}</div>
            </div>
            {f'<div class="broadcast-story-body">{ann["body_html"]}</div>' if ann.get("body_html") else ""}
            <div class="broadcast-actions-row">
              <div class="broadcast-copy-dock" role="group" aria-label="Share and export actions">
                {action_buttons_html}
                <a href="{html.escape(suggest_url)}" target="_blank" rel="noopener noreferrer" class="collab-link-chip">💬 Suggest Edit</a>
              </div>
              <div class="keynote-cross-dock">{''.join(cta_links)}</div>
            </div>
          </div>
        </article>'''

    return f'''
        <article class="broadcast-card is-collapsed" id="{html.escape(ann_id)}" data-format="brief" data-year="{html.escape(ann["year"])}" data-family="{html.escape(ann["family"])}" data-level="{html.escape(ann["level"])}" data-control-mode="{html.escape(ann["control_mode"])}">
          <header class="post-row-header">
            <button type="button" class="post-expand-trigger" aria-expanded="false" aria-controls="{html.escape(panel_id)}">
              <div class="post-trigger-top">
                <span class="chapter-chevron" aria-hidden="true">▶</span>
                <div class="broadcast-meta-row">
                  <span class="year-chip-tag">{html.escape(ann["year"])} · {html.escape(ann_lvl_lbl)}</span>
                  <span class="hero-tag">{fam_icon} {html.escape(ann["family"])}</span>
                  {ann_speaker_compact}
                  <span class="meta-inline-note">⚙️ {html.escape(ann["control_mode"])} · {html.escape(ann["read_time"])}</span>
                </div>
                <span class="chapter-toggle-btn post-toggle-indicator" aria-hidden="true">Expand</span>
              </div>
              <div class="post-trigger-copy">
                <h2 class="broadcast-title">{html.escape(ann["title"])}</h2>
                <p class="post-teaser">{html.escape(ann["hook"])}</p>
              </div>
            </button>
            <div class="post-row-quick-actions" aria-label="Broadcast quick actions">
              {''.join(quick_links)}
              {quick_ctx_capsule}
              {quick_share}
              <a href="{html.escape(suggest_url)}" target="_blank" rel="noopener noreferrer" class="collab-link-chip" title="Suggest an edit or discuss on GitHub">💬 Discuss</a>
            </div>
          </header>
          <div class="post-collapse-panel broadcast-expand-body" id="{html.escape(panel_id)}">
            <div class="expanded-meta-strip">
              <span class="year-chip-tag">{html.escape(ann_full_lvl)}</span>
              <span class="hero-tag">{fam_icon} {html.escape(ann["family"])}</span>
              <span class="control-mode-pill">⚙️ {html.escape(ann["control_mode"])}</span>
              {ann_speaker_detailed}
            </div>
            <p class="broadcast-hook">{html.escape(ann["hook"])}</p>
            <div class="metrics-strip">{metrics_html}</div>
            <div class="broadcast-detail-drawer">
              <ul class="broadcast-deltas">{deltas_html}</ul>
              <div class="broadcast-services-row"><strong>Services &amp; Primitives:</strong> {html.escape(ann["services"])}</div>
            </div>
            {f'<div class="broadcast-story-body">{ann["body_html"]}</div>' if ann.get("body_html") else ""}
            <div class="broadcast-actions-row">
              <div class="broadcast-copy-dock" role="group" aria-label="Share and export actions">
                {action_buttons_html}
                <a href="{html.escape(suggest_url)}" target="_blank" rel="noopener noreferrer" class="collab-link-chip">💬 Suggest Edit</a>
              </div>
              {''.join(cta_links)}
            </div>
          </div>
        </article>'''


def _render_pillar_stage_shell(
    section_id: str,
    section_class: str,
    aria_label: str,
    drawer_id: str,
    stage_key: str,
    accent: str,
    icon: str,
    stage_tag: str,
    title: str,
    subtitle: str,
    count_id: str,
    count_text: str,
    ribbon_html: str,
    body_html: str,
) -> str:
    """Render an interactive Isomorphic Glass collapsible Pillar Stage chamber cleanly without headings inside <summary>."""
    return f'''
    <section class="{html.escape(section_class)}" id="{html.escape(section_id)}" aria-label="{html.escape(aria_label)}">
      <details class="pillar-stage-drawer" id="{html.escape(drawer_id)}" data-pillar-drawer="{html.escape(stage_key)}" data-pillar-accent="{html.escape(accent)}" open>
        <summary class="pillar-stage-summary">
          <div class="pillar-summary-left">
            <span class="pillar-chevron-orb" aria-hidden="true"></span>
            <span class="pillar-glyph-medallion" aria-hidden="true">{icon}</span>
            <div class="pillar-title-stack">
              <div class="pillar-title-row">
                <span class="pillar-stage-tag">{html.escape(stage_tag)}</span>
                <span class="pillar-title">{title}</span>
              </div>
              <span class="pillar-subtitle">{html.escape(subtitle)}</span>
            </div>
          </div>
          <div class="pillar-summary-right">
            <span class="hero-tag pillar-count-pill" id="{html.escape(count_id)}">{html.escape(count_text)}</span>
            <span class="pillar-toggle-badge" aria-hidden="true">
              <span class="pillar-state-open">▾ Collapse</span>
              <span class="pillar-state-closed">▸ Expand</span>
            </span>
          </div>
        </summary>
        <div class="pillar-stage-body">
          <div class="pillar-focus-ribbon">
            {ribbon_html}
          </div>
          {body_html}
        </div>
      </details>
    </section>'''


def _render_keynotes_section(
    keynotes: list[dict],
    session_by_id: dict[str, dict],
    copy_payloads: dict[str, str],
    preview_htmls: dict[str, str],
) -> str:
    """Render the collapsible Keynotes & Vision Theater section cleanly."""
    if not keynotes:
        return _render_pillar_stage_shell(
            section_id="sec-keynotes",
            section_class="keynote-observatory-section",
            aria_label="Keynotes & Vision Theater",
            drawer_id="drawer-keynotes",
            stage_key="keynotes",
            accent="cyan",
            icon="🎙️",
            stage_tag="STAGE 01",
            title="1. Keynotes &amp; Vision Theater",
            subtitle="Executive &amp; technical keynotes with spotlight summaries and benchmarks.",
            count_id="keynotes-count-tag",
            count_text="0 Keynotes",
            ribbon_html='<span class="pillar-ribbon-hint">No keynotes match the active filter</span><button type="button" class="pillar-solo-btn" data-solo-stage="keynotes" aria-pressed="false">🎯 Focus Section</button>',
            body_html='<p class="hero-subdeck">Curated Executive &amp; Technical Keynotes will appear here once published.</p>',
        )

    keynote_cards = [
        _render_single_announcement_card(kn, session_by_id, copy_payloads, preview_htmls)
        for kn in keynotes
    ]
    total_launches = sum(len(k.get("launches", [])) for k in keynotes)

    constellation_chips: list[str] = []
    seen_chip_keys: set[str] = set()
    for k in keynotes:
        sp_name = k["speakers"][0]["name"] if k.get("speakers") else k["title"]
        sp_short = sp_name.replace("Dr. ", "")
        for p in k.get("pillars", [])[:2]:
            chip_key = f"{k['id']}::{p}"
            if chip_key in seen_chip_keys:
                continue
            seen_chip_keys.add(chip_key)
            constellation_chips.append(
                f'<button type="button" class="constellation-pill" data-constellation-jump="{html.escape(k["id"])}" '
                f'data-constellation-pillar="{html.escape(p)}" title="Open {html.escape(sp_name)} spotlight filtered to {html.escape(p)}">'
                f'<span class="constellation-pillar">✦ {html.escape(p)}</span>'
                f'<span class="constellation-speaker">· {html.escape(sp_short)}</span></button>'
            )

    ribbon_html = f'''
      <div class="pillar-topic-strip">
        <span class="pillar-ribbon-hint">Topics:</span>
        <div class="constellation-inline-list">{"".join(constellation_chips)}</div>
      </div>
      <div class="pillar-ribbon-actions">
        <button type="button" class="pillar-solo-btn" data-solo-stage="keynotes" aria-pressed="false" title="Collapse other sections to focus solely on Keynotes">🎯 Focus Section</button>
      </div>'''

    body_html = f'''
      <div class="keynote-stage-grid" id="keynote-stage-grid">
        {"".join(keynote_cards)}
      </div>'''

    kn_word = "Keynote" if len(keynotes) == 1 else "Keynotes"
    return _render_pillar_stage_shell(
        section_id="sec-keynotes",
        section_class="keynote-observatory-section",
        aria_label="Keynotes & Vision Theater",
        drawer_id="drawer-keynotes",
        stage_key="keynotes",
        accent="cyan",
        icon="🎙️",
        stage_tag="STAGE 01",
        title="1. Keynotes &amp; Vision Theater",
        subtitle=f"Executive & technical keynotes — open any card for {total_launches} interactive launch breakdowns & benchmarks.",
        count_id="keynotes-count-tag",
        count_text=f"{len(keynotes)} {kn_word} · {total_launches} Launches",
        ribbon_html=ribbon_html,
        body_html=body_html,
    )


def _render_announcements_section(
    announcements: list[dict],
    session_by_id: dict[str, dict],
    copy_payloads: dict[str, str],
    preview_htmls: dict[str, str],
) -> str:
    """Render Tier 2 Architecture Session Launch Broadcasts paired 1:1 with workbenches."""
    if not announcements:
        return _render_pillar_stage_shell(
            section_id="sec-announcements",
            section_class="broadcast-studio-section",
            aria_label="Launch Broadcasts",
            drawer_id="drawer-broadcasts",
            stage_key="broadcasts",
            accent="amber",
            icon="📣",
            stage_tag="STAGE 02",
            title="2. Launch Broadcasts",
            subtitle="Concise announcement briefs paired 1:1 with engineering deep dives.",
            count_id="broadcasts-count-tag",
            count_text="0 Broadcasts",
            ribbon_html='<span class="pillar-ribbon-hint">No broadcasts match the active filter</span><button type="button" class="pillar-solo-btn" data-solo-stage="broadcasts" aria-pressed="false">🎯 Focus Section</button>',
            body_html='<p class="hero-subdeck">Curated launch dispatches and AI Rules packs are publishing soon.</p>',
        )

    brief_cards = [
        _render_single_announcement_card(ann, session_by_id, copy_payloads, preview_htmls)
        for ann in announcements
    ]

    ribbon_html = '''
      <span class="pillar-ribbon-hint">Quick executive briefs paired 1:1 with session deep dives below</span>
      <div class="pillar-ribbon-actions">
        <button type="button" class="mode-btn pillar-batch-btn" data-batch-scope="broadcasts" data-batch-action="expand">⊞ Expand Briefs</button>
        <button type="button" class="mode-btn pillar-batch-btn" data-batch-scope="broadcasts" data-batch-action="collapse">⊟ Collapse</button>
        <button type="button" class="pillar-solo-btn" data-solo-stage="broadcasts" aria-pressed="false" title="Collapse other sections to focus solely on Launch Broadcasts">🎯 Focus Section</button>
      </div>'''

    body_html = f'''
      <div class="broadcast-studio-grid" id="broadcast-studio-grid">
        {"".join(brief_cards)}
      </div>'''

    br_word = "Broadcast" if len(announcements) == 1 else "Broadcasts"
    return _render_pillar_stage_shell(
        section_id="sec-announcements",
        section_class="broadcast-studio-section",
        aria_label="Launch Broadcasts",
        drawer_id="drawer-broadcasts",
        stage_key="broadcasts",
        accent="amber",
        icon="📣",
        stage_tag="STAGE 02",
        title="2. Launch Broadcasts",
        subtitle="High-signal release briefs paired with deep-dive sessions — click any row to expand.",
        count_id="broadcasts-count-tag",
        count_text=f"{len(announcements)} {br_word} · Click Title to Expand",
        ribbon_html=ribbon_html,
        body_html=body_html,
    )


def _render_sessions_section(
    sessions: list[dict],
    ann_by_id: dict[str, dict],
    copy_payloads: dict[str, str],
    preview_htmls: dict[str, str],
) -> str:
    """Render Tier 2 L000-L400 Deep-Dive Session Workbenches cleanly with bidirectional links."""
    content_parts: list[str] = []
    for s in sessions:
        fam_icon = FAMILIES.get(s["family"], {}).get("icon", "☁️")
        mods_html: list[str] = []
        for m in s["modules"]:
            code_block_html = ""
            if m["code"]:
                py_filename = f"{slugify(m['title'])}.py"
                code_block_html = f'''
                <div class="dna-skeleton-box">
                  <div class="dna-skeleton-header">
                    <span class="dna-label dna-label-code">⚡ Python 3.12+ Reference Baseline</span>
                    <div class="code-action-strip">
                      <button type="button" class="copy-btn preview-code-btn" data-preview-code="true" data-preview-filename="{html.escape(py_filename)}" data-preview-title="{html.escape(m["title"])}" data-preview-lang="python" title="Open syntax-highlighted Python file viewer">👁 Open Viewer</button>
                      <span class="copy-wrap">
                        <button type="button" class="copy-btn" aria-label="Copy Python baseline for {html.escape(m["title"])}">Copy</button>
                        <span class="copy-status-tip" role="status"></span>
                      </span>
                    </div>
                  </div>
                  <div class="code-container">
                    <pre><code class="language-python">{html.escape(clean_code_content(m["code"]))}</code></pre>
                  </div>
                </div>'''
            mods_html.append(f'''
            <details class="problem-card" id="{html.escape(m["id"])}">
              <summary class="problem-summary">
                <div class="problem-left-cluster">
                  <span class="year-chip-tag">{html.escape(m["badge"])}</span>
                  <span class="problem-title">{html.escape(m["title"])}</span>
                </div>
                <span class="problem-chevron">▶</span>
              </summary>
              <div class="problem-details-body">
                {m["html"]}
                {code_block_html}
              </div>
            </details>''')

        launch_chips = [
            f'<a href="#{html.escape(aid)}" class="launch-link-chip">📣 Related Launch Brief →</a>'
            for aid in s["linked_announcements"]
            if aid in ann_by_id
        ]
        s_rules_file = f"{slugify(s['id'])}.rules.md"
        s_brief_file = f"{slugify(s['id'])}.brief.md"
        quick_ctx_capsule = ""
        ctx_capsule = ""
        if s["agent_context"]:
            s_ctx_key = f"payload-session-context-{s['id']}"
            quick_ctx_capsule = _render_ai_rules_capsule(
                title=s["name"],
                filename=s_rules_file,
                raw_md=s["agent_context"],
                payload_key=s_ctx_key,
                preview_htmls=preview_htmls,
                copy_payloads=copy_payloads,
                compact=True,
            )
            ctx_capsule = _render_ai_rules_capsule(
                title=s["name"],
                filename=s_rules_file,
                raw_md=s["agent_context"],
                payload_key=s_ctx_key,
                preview_htmls=preview_htmls,
                copy_payloads=copy_payloads,
                compact=False,
            )

        s_brief_key = f"payload-session-brief-{s['id']}"
        copy_payloads[s_brief_key] = _build_executive_brief_md(
            title=s["name"],
            subtitle=s["tldr"] or f"{s['level_label']} deep-dive architecture session ({s['family']}).",
            metrics=s.get("metrics", []),
            bullets=[],
            canonical_url=f"{BASE_PORTAL_URL}#{s['id']}",
        )
        s_quick_share = _render_share_popover(
            pop_id=f"share-quick-{s['id']}",
            item_anchor=f"#{s['id']}",
            title=s["name"],
            subtitle=s["tldr"] or s["level_label"],
            brief_key=s_brief_key,
            brief_preview_filename=s_brief_file,
            copy_payloads=copy_payloads,
            preview_htmls=preview_htmls,
            compact=True,
        )
        s_full_share = _render_share_popover(
            pop_id=f"share-full-{s['id']}",
            item_anchor=f"#{s['id']}",
            title=s["name"],
            subtitle=s["tldr"] or s["level_label"],
            brief_key=s_brief_key,
            brief_preview_filename=s_brief_file,
            copy_payloads=copy_payloads,
            preview_htmls=preview_htmls,
            compact=False,
        )

        metrics_bar = ""
        if s["metrics"]:
            chips = "".join(
                f'<div class="metric-chip"><span class="metric-val">{html.escape(v)}</span><span class="metric-lbl">{html.escape(l)}</span></div>'
                for v, l in s["metrics"]
            )
            metrics_bar = f'<div class="metrics-strip session-metrics-strip">{chips}</div>'

        tldr_bar = (
            f'<div class="session-tldr-banner"><strong>Architectural Thesis:</strong> {html.escape(s["tldr"])}</div>'
            if s["tldr"]
            else ""
        )
        row_teaser = (
            f'<p class="post-teaser session-row-teaser">{html.escape(s["tldr"])}</p>'
            if s["tldr"]
            else ""
        )

        overview_block = ""
        if s["overview_html"]:
            overview_block = (
                f'<details class="theory-details" open><summary class="theory-summary">'
                f'<span style="font-family:var(--font-mono);font-size:0.8rem;color:var(--accent-cyan);font-weight:700;">'
                f'📖 SESSION SYNTHESIS &amp; ARCHITECTURE</span><span class="problem-chevron">▶</span></summary>'
                f'<div class="theory-body-wrapper">{s["overview_html"]}</div></details>'
            )

        panel_id = f"body-{s['id']}"
        s_issue_title = urllib.parse.quote_plus(f"Session Improvement: {s['name']}")
        s_issue_url = f"https://github.com/vadde/re-Invent/issues/new?title={s_issue_title}"
        s_speaker_compact = _render_speaker_pills(s.get("speakers", []), detailed=False)
        s_speaker_detailed = _render_speaker_pills(s.get("speakers", []), detailed=True)

        content_parts.append(f'''
        <section class="pattern-chapter is-collapsed" id="{html.escape(s["id"])}" data-year="{html.escape(s["year"])}" data-family="{html.escape(s["family"])}" data-level="{html.escape(s["level"])}" data-control-mode="{html.escape(s["control_mode"])}">
          <header class="chapter-header-bar post-row-header">
            <button type="button" class="chapter-expand-trigger post-expand-trigger" aria-expanded="false" aria-controls="{html.escape(panel_id)}">
              <div class="post-trigger-top">
                <span class="chapter-chevron" aria-hidden="true">▶</span>
                <div class="chapter-meta-badges">
                  <span class="year-chip-tag">{html.escape(s["year"])} · {html.escape(s["level_compact"])}</span>
                  <span class="hero-tag">{fam_icon} {html.escape(s["family"])}</span>
                  {s_speaker_compact}
                  <span class="meta-inline-note">⚙️ {html.escape(s["control_mode"])} · {html.escape(s["read_time"])}</span>
                </div>
                <span class="chapter-toggle-btn post-toggle-indicator" aria-hidden="true">Expand</span>
              </div>
              <div class="post-trigger-copy">
                <h2 class="chapter-title">{html.escape(s["name"])}</h2>
                {row_teaser}
              </div>
            </button>
            <div class="chapter-header-right post-row-quick-actions" aria-label="Session quick actions">
              {''.join(launch_chips)}
              {quick_ctx_capsule}
              {s_quick_share}
              <a href="{html.escape(s_issue_url)}" target="_blank" rel="noopener noreferrer" class="collab-link-chip" title="Suggest an edit or discuss on GitHub">💬 Discuss</a>
            </div>
          </header>
          <div class="chapter-content-body post-collapse-panel" id="{html.escape(panel_id)}">
            <div class="session-workbench-subbar">
              <div class="session-subbar-chips">
                <span class="year-chip-tag">{html.escape(s["level_label"])}</span>
                <span class="hero-tag">{fam_icon} {html.escape(s["family"])}</span>
                <span class="control-mode-pill">⚙️ {html.escape(s["control_mode"])}</span>
                {s_speaker_detailed}
                {''.join(launch_chips)}
              </div>
              <div class="session-subbar-actions">
                {ctx_capsule}
                {s_full_share}
              </div>
            </div>
            {tldr_bar}
            {metrics_bar}
            {overview_block}
            <div class="problems-catalog">
              {''.join(mods_html)}
            </div>
            <footer class="post-collab-bar">
              <span class="post-collab-prompt">Have a sharper production bound, correction, or trade-off to add?</span>
              <a href="{html.escape(s_issue_url)}" target="_blank" rel="noopener noreferrer" class="collab-link-chip">💬 Suggest Improvement on GitHub →</a>
            </footer>
          </div>
        </section>''')
    return "\n".join(content_parts)


def _short_mermaid_label(text: str, max_len: int = 30) -> str:
    """Wrap or truncate labels cleanly for compact dynamic Mermaid SSR nodes."""
    cleaned = re.sub(r'["<>]+', "", str(text or "")).strip()
    if len(cleaned) <= max_len:
        return cleaned
    return cleaned[: max_len - 1].rstrip() + "…"


def _format_tri_counts(kc: int, bc: int, sc: int) -> str:
    """Format crisp non-zero Keynote · Broadcast · Session summary counts."""
    parts: list[str] = []
    if kc:
        parts.append(f"{kc} {'Keynote' if kc == 1 else 'Keynotes'}")
    if bc:
        parts.append(f"{bc} {'Broadcast' if bc == 1 else 'Broadcasts'}")
    if sc:
        parts.append(f"{sc} {'Session' if sc == 1 else 'Sessions'}")
    return " · ".join(parts) if parts else "0 Matches"


def _build_ssr_synthesis_mermaid(keynotes: list[dict], announcements: list[dict], sessions: list[dict]) -> str:
    """Compile an accurate cross-pillar Mermaid synthesis diagram from keynotes, broadcasts & sessions."""
    if not sessions and not keynotes and not announcements:
        return (
            "flowchart LR\n"
            '    ROOT["🗺️ Enterprise Architecture Synthesis<br/>(Awaiting Curated Talks)"]'
        )
    summary = _format_tri_counts(len(keynotes), len(announcements), len(sessions))
    lines = [
        "flowchart LR",
        f'    ROOT["🎯 Curated Portfolio<br/>({summary})"]',
    ]
    for idx, k in enumerate(keynotes[:3]):
        kid_node = f"K{idx}"
        spk = k["speakers"][0]["name"].replace("Dr. ", "") if k.get("speakers") else k["title"]
        lines.append(f'    {kid_node}["🎙️ {_short_mermaid_label(spk, 24)}<br/>{_short_mermaid_label(k["impact"], 28)}"]')
        lines.append(f"    ROOT --> {kid_node}")
    for idx, s in enumerate(sessions[:5]):
        title_line = _short_mermaid_label(s["name"], 28)
        ctrl_line = _short_mermaid_label(s["control_mode"], 26)
        sid_node = f"S{idx}"
        pid_node = f"P{idx}"
        lvl = format_level_label(s["level"], compact=True)
        metric_line = (
            _short_mermaid_label(f"{s['metrics'][0][0]} · {s['metrics'][0][1]}", 28)
            if s.get("metrics")
            else _short_mermaid_label(s["services"], 28)
        )
        lines.append(f'    {sid_node}["{_short_mermaid_label(s["family"], 22)} ({lvl})<br/>{title_line}"]')
        lines.append(f'    {pid_node}(["{ctrl_line}<br/>{metric_line}"])')
        lines.append(f"    ROOT --> {sid_node} --> {pid_node}")
    return "\n".join(lines)


def _build_explorer_records(keynotes: list[dict], announcements: list[dict], sessions: list[dict]) -> list[dict]:
    """Assemble live catalog records powering the interactive Architecture & Session Explorer."""
    records: list[dict] = []
    for k in keynotes:
        first_metric = f"{k['metrics'][0][0]} · {k['metrics'][0][1]}" if k.get("metrics") else ""
        records.append({
            "id": k["id"],
            "kind": "Keynote",
            "format": "keynote",
            "title": k["title"],
            "shortTitle": _short_mermaid_label(k["title"], 30),
            "year": k["year"],
            "family": k["family"],
            "familyIcon": "🎙️",
            "level": k["level"],
            "levelCompact": format_level_label(k["level"], compact=True),
            "levelLabel": format_level_label(k["level"]),
            "controlMode": k["control_mode"],
            "services": k["services"],
            "speakers": [sp["name"] for sp in k.get("speakers", [])],
            "speakersLine": " · ".join(sp["name"] for sp in k.get("speakers", [])),
            "headlineMetric": _short_mermaid_label(first_metric or k["impact"], 30),
            "summary": k.get("tagline") or k["hook"],
            "metrics": [f"{v} {l}" for v, l in k["metrics"][:4]],
        })
    for a in announcements:
        first_metric = f"{a['metrics'][0][0]} · {a['metrics'][0][1]}" if a.get("metrics") else ""
        records.append({
            "id": a["id"],
            "kind": "Launch Broadcast",
            "format": a.get("format", "brief"),
            "title": a["title"],
            "shortTitle": _short_mermaid_label(a["title"], 30),
            "year": a["year"],
            "family": a["family"],
            "familyIcon": FAMILIES.get(a["family"], {}).get("icon", "📣"),
            "level": a["level"],
            "levelCompact": format_level_label(a["level"], compact=True),
            "levelLabel": format_level_label(a["level"]),
            "controlMode": a["control_mode"],
            "services": a["services"],
            "speakers": [sp["name"] for sp in a.get("speakers", [])],
            "speakersLine": " · ".join(sp["name"] for sp in a.get("speakers", [])),
            "headlineMetric": _short_mermaid_label(first_metric or a["impact"], 30),
            "summary": a["hook"],
            "metrics": [f"{v} {l}" for v, l in a["metrics"][:4]],
        })
    for s in sessions:
        first_metric = f"{s['metrics'][0][0]} · {s['metrics'][0][1]}" if s.get("metrics") else ""
        records.append({
            "id": s["id"],
            "kind": "Session Deep Dive",
            "format": "session",
            "title": s["name"],
            "shortTitle": _short_mermaid_label(s["name"], 30),
            "year": s["year"],
            "family": s["family"],
            "familyIcon": FAMILIES.get(s["family"], {}).get("icon", "☁️"),
            "level": s["level"],
            "levelCompact": s.get("level_compact") or format_level_label(s["level"], compact=True),
            "levelLabel": s["level_label"],
            "controlMode": s["control_mode"],
            "services": s["services"],
            "speakers": [sp["name"] for sp in s.get("speakers", [])],
            "speakersLine": " · ".join(sp["name"] for sp in s.get("speakers", [])),
            "headlineMetric": _short_mermaid_label(first_metric or s["services"], 30),
            "summary": s["tldr"] or f"{s['level_label']} session workbench for {s['family']}.",
            "metrics": [f"{v} {l}" for v, l in s["metrics"][:4]],
        })
    return records


def generate_html(
    keynotes: list[dict],
    announcements: list[dict],
    sessions: list[dict],
    all_topics_index: list[dict],
) -> str:
    years = sorted(
        {s["year"] for s in sessions} | {a["year"] for a in announcements} | {k["year"] for k in keynotes},
        reverse=True,
    )
    family_keynote_counts = {fam: 0 for fam in FAMILIES}
    family_ann_counts = {fam: 0 for fam in FAMILIES}
    family_counts = {fam: 0 for fam in FAMILIES}
    for k in keynotes:
        fam = k["family"]
        if fam in family_keynote_counts:
            family_keynote_counts[fam] += 1
    for a in announcements:
        fam = a["family"]
        if fam in family_ann_counts:
            family_ann_counts[fam] += 1
    for s in sessions:
        fam = s["family"]
        if fam in family_counts:
            family_counts[fam] += 1

    def _radar_count_label(fam_name: str) -> str:
        return _format_tri_counts(
            family_keynote_counts.get(fam_name, 0),
            family_ann_counts.get(fam_name, 0),
            family_counts.get(fam_name, 0),
        )

    family_radar_grid_html = "".join(
        f'''
        <button type="button" class="family-radar-card{" is-empty-domain" if family_keynote_counts.get(fam, 0) + family_ann_counts.get(fam, 0) + family_counts.get(fam, 0) == 0 else ""}" data-family-card="{fam}" aria-pressed="false">
          <div class="family-card-top">
            <span class="family-name">{fdata["icon"]} {fam}</span>
            <span class="family-count-badge" data-family-radar-count="{fam}" style="font-size:0.75rem;padding:3px 8px;">{_radar_count_label(fam)}</span>
          </div>
          <div class="family-gut-say">{fdata["desc"]}</div>
        </button>'''
        for fam, fdata in FAMILIES.items()
    )

    total_corpus = len(keynotes) + len(announcements) + len(sessions)
    year_buttons = [
        f'<button type="button" class="year-pill-btn" data-year-target="all" aria-pressed="true">All Years <span class="pill-count">({total_corpus})</span></button>'
    ]
    for y in years:
        y_count = (
            sum(1 for k in keynotes if k["year"] == y)
            + sum(1 for a in announcements if a["year"] == y)
            + sum(1 for s in sessions if s["year"] == y)
        )
        year_buttons.append(
            f'<button type="button" class="year-pill-btn" data-year-target="{html.escape(y)}" aria-pressed="false">{html.escape(y)} <span class="pill-count">({y_count})</span></button>'
        )

    session_by_id = {s["id"]: s for s in sessions}
    ann_by_id = {a["id"]: a for a in announcements}
    copy_payloads: dict[str, str] = {}
    preview_htmls: dict[str, str] = {}

    keynotes_section_html = _render_keynotes_section(keynotes, session_by_id, copy_payloads, preview_htmls)
    announcements_section_html = _render_announcements_section(announcements, session_by_id, copy_payloads, preview_htmls)
    all_chapters_html = _render_sessions_section(sessions, ann_by_id, copy_payloads, preview_htmls)
    sessions_ribbon_html = '''
      <span class="pillar-ribbon-hint">Deep-dive engineering playbooks, architecture bounds, Mermaid visuals &amp; verified code</span>
      <div class="pillar-ribbon-actions">
        <button type="button" class="mode-btn pillar-batch-btn" data-batch-scope="sessions" data-batch-action="expand">⊞ Expand Sessions</button>
        <button type="button" class="mode-btn pillar-batch-btn" data-batch-scope="sessions" data-batch-action="collapse">⊟ Collapse</button>
        <button type="button" class="pillar-solo-btn" data-solo-stage="sessions" aria-pressed="false" title="Collapse other sections to focus solely on Curated Sessions">🎯 Focus Section</button>
      </div>'''
    sessions_body_html = f'''
      <div class="sessions-feed-list">
{all_chapters_html}
      </div>'''
    ss_word = "Workbench" if len(sessions) == 1 else "Workbenches"
    sessions_section_html = _render_pillar_stage_shell(
        section_id="all-pattern-chapters",
        section_class="sessions-feed-section",
        aria_label="Curated Sessions",
        drawer_id="drawer-sessions",
        stage_key="sessions",
        accent="violet",
        icon="🏛️",
        stage_tag="STAGE 03",
        title="3. Curated Sessions",
        subtitle="Production architecture workbenches with L100–L500 depth, trade-offs & code baselines.",
        count_id="sessions-count-tag",
        count_text=f"{len(sessions)} {ss_word} · Deep-Dive Proof",
        ribbon_html=sessions_ribbon_html,
        body_html=sessions_body_html,
    )

    explorer_records = _build_explorer_records(keynotes, announcements, sessions)
    default_rec = explorer_records[0] if explorer_records else {
        "id": "sec-hero",
        "familyIcon": "🌌",
        "family": "Agentic AI",
        "title": "Curated Sessions Launching Soon",
        "summary": "Select a curated session below to inspect production architecture boundaries and bounds.",
    }
    family_options_html = "".join(
        f'<option value="{html.escape(fam)}">{fdata["icon"]} {html.escape(fam)}</option>'
        for fam, fdata in FAMILIES.items()
    )
    control_modes = sorted({r["controlMode"] for r in explorer_records if r.get("controlMode")})
    control_options_html = "".join(
        f'<option value="{html.escape(cm)}">{html.escape(cm)}</option>' for cm in control_modes
    )
    year_options_html = "".join(
        f'<option value="{html.escape(y)}">{html.escape(y)} ({sum(1 for r in explorer_records if r["year"] == y)} Curated)</option>'
        for y in years
    )
    ssr_synthesis_mermaid = _build_ssr_synthesis_mermaid(keynotes, announcements, sessions)
    level_keynote_counts = {
        lvl: sum(1 for k in keynotes if k["level"] == lvl)
        for lvl in ("L000", "L100", "L200", "L300", "L400", "L500")
    }
    level_ann_counts = {
        lvl: sum(1 for a in announcements if a["level"] == lvl)
        for lvl in ("L000", "L100", "L200", "L300", "L400", "L500")
    }
    level_session_counts = {
        lvl: sum(1 for s in sessions if s["level"] == lvl)
        for lvl in ("L000", "L100", "L200", "L300", "L400", "L500")
    }

    def _lvl_count_badge(lvl_code: str) -> str:
        return _format_tri_counts(
            level_keynote_counts.get(lvl_code, 0),
            level_ann_counts.get(lvl_code, 0),
            level_session_counts.get(lvl_code, 0),
        )

    keynote_switcher_html = "".join(
        f'<button type="button" class="keynote-switch-pill" data-keynote-switch="{html.escape(k["id"])}" aria-pressed="false">'
        f'{html.escape(k["speakers"][0]["name"] if k.get("speakers") else k["title"])}</button>'
        for k in keynotes
    )

    tri_summary = _format_tri_counts(len(keynotes), len(announcements), len(sessions))

    total_diagrams = _MERMAID_DIAGRAM_COUNTER + 1  # +1 for external synthesis diagram

    og_title = "AWS re:Invent 2026: Keynotes, Agentic Guardrails &amp; AI-Native Delivery"
    og_description = (
        f"{len(keynotes)} Keynotes, {len(announcements)} Launch Broadcasts &amp; "
        f"{len(sessions)} Deep-Dive Workbenches — Amazon Ergo, AWS Context, Aurora Branching, "
        f"AWS Green Light, AWS Continuum/Cedar, Strands, and AI-Native Engineering."
    )
    og_image_url = "https://vadde.github.io/re-Invent/assets/preview.png?v=20261203"
    og_image_alt = (
        "AWS re:Invent 2026 Intelligence Deck — Keynotes (Matt Garman, Swami Sivasubramanian, "
        "Marc Brooker) and Leadership Playbooks (Matthias Patzak)"
    )

    return f'''<!DOCTYPE html>
<html lang="en" prefix="og: https://ogp.me/ns#" data-theme="liquid">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="text-scale" content="scale">
  <title>re:Invent Intelligence Deck — Keynotes, Broadcasts, Deep-Dive Architectures &amp; AI Rules</title>
  <meta name="description" content="{og_description}">
  <meta name="author" content="Appa Rao Vadde">
  <meta name="theme-color" content="#04060f">
  <link rel="canonical" href="https://vadde.github.io/re-Invent/">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://vadde.github.io/re-Invent/">
  <meta property="og:site_name" content="re:Invent Intelligence Deck">
  <meta property="og:title" content="{og_title}">
  <meta property="og:description" content="{og_description}">
  <meta property="og:image" content="{og_image_url}">
  <meta property="og:image:secure_url" content="{og_image_url}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:alt" content="{og_image_alt}">
  <meta property="og:locale" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{og_title}">
  <meta name="twitter:description" content="{og_description}">
  <meta name="twitter:image" content="{og_image_url}">
  <meta name="twitter:image:alt" content="{og_image_alt}">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%2300f2fe'/%3E%3Cstop offset='1' stop-color='%23a855f7'/%3E%3Cstop offset='1' stop-color='%23ff4de1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='16' fill='url(%23g)'/%3E%3Ctext x='50%25' y='55%25' font-family='sans-serif' font-size='26' font-weight='900' fill='white' text-anchor='middle' dominant-baseline='middle'%3Ere:%3C/text%3E%3C/svg%3E">

  <link rel="stylesheet" href="./style.css">

  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11.10.0/highlight.min.js"></script>

  <script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"></script>
  <script>
    mermaid.initialize({{
      startOnLoad: false,
      theme: 'dark',
      flowchart: {{
        useMaxWidth: false,
        htmlLabels: true,
        curve: 'basis',
        padding: 22,
        nodeSpacing: 52,
        rankSpacing: 68,
        diagramPadding: 28
      }},
      state: {{
        useMaxWidth: false,
        padding: 20,
        nodeSpacing: 48,
        rankSpacing: 64
      }},
      sequence: {{
        useMaxWidth: true,
        actorMargin: 56,
        boxMargin: 16,
        messageMargin: 42,
        diagramMarginX: 28,
        diagramMarginY: 20
      }},
      themeVariables: {{
        darkMode: true,
        background: 'transparent',
        primaryColor: '#132a46',
        primaryBorderColor: '#38bdf8',
        primaryTextColor: '#f1f5f9',
        secondaryColor: '#1e1b4b',
        tertiaryColor: '#0f172a',
        lineColor: '#a855f7',
        quadrant1Fill: '#0c273d',
        quadrant2Fill: '#0e3242',
        quadrant3Fill: '#2c1528',
        quadrant4Fill: '#291f14',
        quadrant1TextFill: '#f1f5f9',
        quadrant2TextFill: '#f1f5f9',
        quadrant3TextFill: '#f1f5f9',
        quadrant4TextFill: '#f1f5f9',
        quadrantTitleFill: '#f8fafc',
        quadrantXAxisTextFill: '#cbd5e1',
        quadrantYAxisTextFill: '#cbd5e1',
        quadrantPointFill: '#38bdf8',
        quadrantPointTextFill: '#f8fafc',
        quadrantInternalBorderStrokeFill: '#475569',
        quadrantExternalBorderStrokeFill: '#334155',
        xyChart: {{
          backgroundColor: 'transparent',
          titleColor: '#f8fafc',
          xAxisLabelColor: '#cbd5e1',
          yAxisLabelColor: '#cbd5e1',
          yAxisTitleColor: '#cbd5e1',
          plotColorPalette: '#38bdf8'
        }},
        fontFamily: 'Inter, system-ui, sans-serif'
      }}
    }});
  </script>
</head>
<body data-density="architect">
  <div class="canvas-ambient-halo" aria-hidden="true">
    <div class="halo-orb-pointer" id="halo-orb"></div>
    <div class="halo-orb-aurora"></div>
  </div>

  <div id="portal-live-status" class="portal-live-status" role="status" aria-live="polite"></div>

  <header class="header-glass">
    <div class="header-left-cluster">
      <a href="#sec-hero" class="brand-badge">
        <div class="brand-logo-icon">🌌</div>
        <div class="brand-text-group">
          <span class="brand-title">re:Invent</span>
          <span class="brand-subtitle">Cloud &amp; AI Intelligence Deck</span>
        </div>
      </a>
      <nav class="hud-jump-nav" id="hud-jump-nav" aria-label="Workspace View Switcher">
        <button type="button" class="hud-jump-pill is-active-stage" id="hud-view-all" data-stage-target="all" aria-pressed="true" title="Show Full Architecture Feed (Keynotes, Broadcasts &amp; Sessions)">
          <span>🌌 All</span>
          <span class="hud-count-badge" id="hud-all-count">{total_corpus}</span>
        </button>
        <a href="#sec-keynotes" class="hud-jump-pill" id="hud-jump-keynotes" data-stage-target="keynotes" aria-pressed="false" title="Focus Dedicated Keynotes Observatory">
          <span>🎙️ Keynotes</span>
          <span class="hud-count-badge" id="hud-keynotes-count">{len(keynotes)}</span>
        </a>
        <a href="#sec-announcements" class="hud-jump-pill" id="hud-jump-broadcasts" data-stage-target="broadcasts" aria-pressed="false" title="Focus Launch Broadcasts">
          <span>📣 Broadcasts</span>
          <span class="hud-count-badge" id="hud-broadcasts-count">{len(announcements)}</span>
        </a>
        <a href="#all-pattern-chapters" class="hud-jump-pill" id="hud-jump-sessions" data-stage-target="sessions" aria-pressed="false" title="Focus Curated Engineering Workbenches">
          <span>🏛️ Sessions</span>
          <span class="hud-count-badge" id="hud-sessions-count">{len(sessions)}</span>
        </a>
      </nav>
    </div>

    <div class="header-controls-cluster">
      <button type="button" class="hud-search-btn" id="hud-search-trigger" title="Global Fuzzy Search (⌘K)">
        <span>Search...</span>
        <span class="kbd-shortcut">⌘K</span>
      </button>

      <div class="theme-picker-group">
        <button type="button" class="theme-pill-btn active" data-theme-set="liquid" title="Deep Space Liquid Glass">Liquid</button>
        <button type="button" class="theme-pill-btn" data-theme-set="mica" title="Fluent Aero Mica">Mica</button>
        <button type="button" class="theme-pill-btn" data-theme-set="holo" title="Holo 2050 Cyberpunk">Holo</button>
        <button type="button" class="theme-pill-btn" data-theme-set="matrix" title="Matrix Obsidian">Matrix</button>
      </div>

      <div class="hud-zoom-stepper" id="hud-zoom-stepper" role="group" aria-label="Scale &amp; Wide Fit Controls">
        <button type="button" class="zoom-btn zoom-out" id="zoom-out-btn" aria-label="Scale Down" title="Scale Down (Alt+−)">−</button>
        <button type="button" class="zoom-level-badge" id="zoom-level-badge" aria-label="Current Scale (Click for 100%)" title="Click to Reset (100%)">100%</button>
        <button type="button" class="zoom-btn zoom-in" id="zoom-in-btn" aria-label="Scale Up" title="Scale Up (Alt++)">+</button>
        <button type="button" class="zoom-fit-btn" id="zoom-fit-btn" aria-label="Toggle Wide Canvas Fit" title="Toggle Full-Width Canvas (Alt+F)">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
          <span>Wide</span>
        </button>
      </div>

      <button type="button" class="hud-tool-btn audio-muted" id="audio-toggle-btn" title="Audio Feedback: MUTED (Click to Enable)" aria-pressed="false">🔇</button>
      <a href="https://github.com/vadde/re-Invent" target="_blank" rel="noopener" class="hud-tool-btn" title="Collaborate on GitHub">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
      </a>
    </div>
  </header>

  <div class="layout-container">
    <button type="button" class="floating-back-to-top" id="floating-back-to-top" aria-label="Back to top" title="Back to Top (Home)">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m18 15-6-6-6 6"></path>
      </svg>
    </button>

    <main class="content-area">
      <div class="stage-wrapper">
        <section class="command-deck-hero" id="sec-hero">
          <div class="masthead-top-row">
            <div class="masthead-title-block">
              <div class="masthead-headline-row">
                <h1 class="hero-headline">re:Invent Architecture Feed</h1>
                <span class="nav-pill" id="masthead-summary-pill">{len(years)} Year · {tri_summary} · {total_diagrams} Diagrams</span>
              </div>
              <p class="hero-subdeck">
                Keynote Vision Spotlights, Launch Broadcasts &amp; Deep-Dive Workbenches — with 1-click AI Rules packs ready for Kiro, Cursor, Claude Code &amp; <code>AGENTS.md</code>.
              </p>
            </div>
            <button type="button" class="overview-quick-btn" id="overview-toggle-btn" aria-expanded="false" aria-controls="sec-overview-drawer">🗺️ Architecture Map</button>
          </div>

          <div class="deck-toolbar-cluster" aria-label="Feed filters and reading controls">
            <div class="toolbar-cluster-block">
              <span class="toolbar-cluster-label">Year</span>
              <div class="year-toolbar" id="year-filter-bar" role="toolbar" focusgroup="toolbar wrap" aria-label="Conference Year Filter">
                {''.join(year_buttons)}
              </div>
            </div>
            <div class="toolbar-cluster-block">
              <span class="toolbar-cluster-label">Level</span>
              <div class="level-toolbar" id="level-filter-bar" role="toolbar" focusgroup="toolbar wrap" aria-label="Session Level Filter">
                <button type="button" class="level-pill-btn" data-level-target="all" aria-pressed="true">All</button>
                <button type="button" class="level-pill-btn" data-level-target="L000" aria-pressed="false" title="Keynotes &amp; Vision (No Level)">Keynote</button>
                <button type="button" class="level-pill-btn" data-level-target="L100" aria-pressed="false">L100</button>
                <button type="button" class="level-pill-btn" data-level-target="L200" aria-pressed="false">L200</button>
                <button type="button" class="level-pill-btn" data-level-target="L300" aria-pressed="false">L300</button>
                <button type="button" class="level-pill-btn" data-level-target="L400" aria-pressed="false">L400</button>
                <button type="button" class="level-pill-btn" data-level-target="L500" aria-pressed="false">L500</button>
              </div>
            </div>
            <div class="toolbar-cluster-block">
              <label class="toolbar-cluster-label" for="hero-family-select">Family</label>
              <select class="compact-select" id="hero-family-select" aria-label="Filter by Architecture Family">
                <option value="all">All 7 Families</option>
                {family_options_html}
              </select>
            </div>
            <div class="toolbar-cluster-block">
              <span class="toolbar-cluster-label">View</span>
              <div class="density-toolbar" id="density-mode-bar" role="toolbar" focusgroup="toolbar wrap" aria-label="Reading Density Mode">
                <button type="button" class="density-pill-btn" data-density-target="architect" aria-pressed="true">🔬 Deep</button>
                <button type="button" class="density-pill-btn" data-density-target="skim" aria-pressed="false">⚡ Skim</button>
              </div>
            </div>
            <div class="toolbar-cluster-block toolbar-feed-actions">
              <button type="button" class="mode-btn overview-reset-btn" id="hero-reset-filters-btn" hidden title="Reset active filters">↺ Reset</button>
              <button type="button" class="mode-btn" id="btn-expand-all" title="Expand all broadcasts and sessions">⊞ Expand All</button>
              <button type="button" class="mode-btn" id="btn-collapse-all" title="Collapse all broadcasts and sessions">⊟ Collapse All</button>
              <button type="button" class="mode-btn" id="btn-focus-mode" title="Focus mode: Collapse other posts when opening one">🎯 Focus</button>
            </div>
          </div>

          <details class="overview-drawer" id="sec-overview-drawer">
            <summary class="overview-drawer-summary">
              <span class="overview-summary-left">
                <span>🗺️</span>
                <span>Architecture Overview, Explorer, 7 Cloud Families &amp; Level Guide</span>
              </span>
              <span class="overview-summary-right">
                <span class="year-chip-tag overview-slice-pill" id="overview-active-slice-pill">All Years · All Levels · {tri_summary}</span>
                <span class="chapter-toggle-btn overview-summary-pill">Toggle Reference</span>
              </span>
            </summary>
            <div class="overview-drawer-body">
              <section class="sift-interactive-panel" id="sec-sift">
                <div class="section-hud-header">
                  <div class="section-hud-title">
                    <span>⚡</span>
                    <span>Architecture &amp; Session Explorer</span>
                  </div>
                  <div class="sift-header-actions">
                    <span class="hero-tag" id="sift-slice-badge">Synced w/ Feed Filters</span>
                    <button type="button" class="broadcast-btn broadcast-btn-compact" id="sift-reset-btn" title="Reset all Year, Level, Family &amp; Control filters">↺ Reset All</button>
                  </div>
                </div>
                <p style="font-size:0.92rem;color:var(--text-muted);">
                  Two-way synchronized navigator: filter across conference year, architecture family, governance mode, or session depth—every feed, family card, synthesis graph, and level row updates live together.
                </p>

                <div class="sift-simulator-box">
                  <div class="sift-input-group">
                    <label class="sift-input-label" for="sift-input-year">0. Conference Year</label>
                    <select class="sift-select" id="sift-input-year">
                      <option value="all">All Years ({total_corpus} Curated)</option>
                      {year_options_html}
                    </select>
                  </div>

                  <div class="sift-input-group">
                    <label class="sift-input-label" for="sift-input-type">1. Architecture Family</label>
                    <select class="sift-select" id="sift-input-type">
                      <option value="all">All 7 Cloud Families</option>
                      {family_options_html}
                    </select>
                  </div>

                  <div class="sift-input-group">
                    <label class="sift-input-label" for="sift-target-goal">2. Control &amp; Governance Mode</label>
                    <select class="sift-select" id="sift-target-goal">
                      <option value="all">All Governance Modes</option>
                      {control_options_html}
                    </select>
                  </div>

                  <div class="sift-input-group">
                    <label class="sift-input-label" for="sift-constraint-n">3. Session Level</label>
                    <select class="sift-select" id="sift-constraint-n">
                      <option value="all">All Levels (Keynotes + L100–L500)</option>
                      <option value="L000">Keynotes / General (No AWS Level · L000)</option>
                      <option value="L100">L100 (Foundational Concepts)</option>
                      <option value="L200">L200 (Applied Solution Pattern)</option>
                      <option value="L300">L300 (Advanced Production Architecture)</option>
                      <option value="L400">L400 (Deep Internals &amp; Tail Bounds)</option>
                      <option value="L500">L500 (Master Class &amp; Distinguished Systems)</option>
                    </select>
                  </div>
                </div>

                <div class="sift-output-deck" id="sift-recommendation-card">
                  <div class="sift-output-header">
                    <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--accent-cyan);text-transform:uppercase;">Matched Curated Slice</span>
                    <span class="hero-tag" id="sift-family-pill">{default_rec["familyIcon"]} {html.escape(default_rec["family"])}</span>
                  </div>
                  <div class="sift-matched-pattern" id="sift-matched-name">{html.escape(default_rec["title"])}</div>
                  <div class="sift-mantra-box" id="sift-mantra-text">{html.escape(default_rec["summary"])}</div>
                  <div class="sift-match-list" id="sift-match-list" aria-live="polite"></div>
                  <div class="sift-action-footer">
                    <div class="sift-metrics-row" id="sift-metrics-row"></div>
                    <a href="#{html.escape(default_rec["id"])}" class="broadcast-cta" id="sift-action-link">Open Curated Architecture →</a>
                  </div>
                </div>
              </section>

              <section class="sift-interactive-panel" id="sec-families">
                <div class="section-hud-header">
                  <div class="section-hud-title">
                    <span>🧭</span>
                    <span>The 7 re:Invent Architecture Families</span>
                  </div>
                  <span class="hero-tag" id="families-domain-status">Domain Matrix · Live Filtered Counts</span>
                </div>
                <p style="font-size:0.92rem;color:var(--text-muted);">
                  <em>Click any architecture domain to filter matching talks and broadcasts across the active Year and Level slice.</em>
                </p>
                <div class="families-radar-grid">
{family_radar_grid_html}
                </div>
              </section>

              <section class="canvas-container" id="sec-flowchart">
                <div class="canvas-header-bar">
                  <span class="canvas-type-tag" id="overview-synthesis-title">🗺️ Curated Portfolio Synthesis — {tri_summary}</span>
                  <div class="canvas-controls-group">
                    <button type="button" class="canvas-tool-btn zoom-out-btn" title="Zoom Out">−</button>
                    <span class="zoom-level-badge">100%</span>
                    <button type="button" class="canvas-tool-btn zoom-in-btn" title="Zoom In">+</button>
                    <button type="button" class="canvas-tool-btn zoom-reset-btn" title="Reset Zoom">⟲</button>
                    <button type="button" class="canvas-tool-btn fullscreen-btn" title="View Fullscreen Theater">⛶</button>
                  </div>
                </div>
                <div class="canvas-viewport">
                  <div class="canvas-content-surface">
                    <pre class="mermaid" id="mermaid-diagram-master-flowchart">
{ssr_synthesis_mermaid}
                    </pre>
                  </div>
                </div>
                <div class="canvas-caption" id="overview-synthesis-caption">Dynamically synthesized across all curated talks matching active Year, Level, Family &amp; Governance Mode filters</div>
              </section>

              <section class="sift-interactive-panel" id="sec-triage">
                <div class="section-hud-header">
                  <div class="section-hud-title">
                    <span>⚡</span>
                    <span>Practitioner Session Depth Guide (Keynotes &amp; L100–L500)</span>
                  </div>
                  <span class="hero-tag">Click Row to Filter Level</span>
                </div>

                <div class="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Level</th>
                        <th>Live Slice Matches</th>
                        <th>Audience &amp; Depth</th>
                        <th>What You Get in Each Workbench</th>
                        <th>Best Reading Mode</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="level-row-clickable" data-level-row="L000" tabindex="0">
                        <td><code>Keynote (L000)</code></td>
                        <td><span class="year-chip-tag" data-level-match-count="L000">{_lvl_count_badge("L000")}</span></td>
                        <td>Level-Free Keynotes &amp; Vision</td>
                        <td>General keynote launches &amp; directional industry bets without an AWS L100–L500 track</td>
                        <td>Executive Skim</td>
                      </tr>
                      <tr class="level-row-clickable" data-level-row="L100" tabindex="0">
                        <td><code>L100</code></td>
                        <td><span class="year-chip-tag" data-level-match-count="L100">{_lvl_count_badge("L100")}</span></td>
                        <td>Foundational Overview</td>
                        <td>Core mental models, new service introductions &amp; executive TL;DRs</td>
                        <td>Executive Skim</td>
                      </tr>
                      <tr class="level-row-clickable" data-level-row="L200" tabindex="0">
                        <td><code>L200</code></td>
                        <td><span class="year-chip-tag" data-level-match-count="L200">{_lvl_count_badge("L200")}</span></td>
                        <td>Applied Solutions</td>
                        <td>Service fit trade-offs, integration topologies &amp; reference architectures</td>
                        <td>Skim + Diagrams</td>
                      </tr>
                      <tr class="level-row-clickable" data-level-row="L300" tabindex="0">
                        <td><code>L300</code></td>
                        <td><span class="year-chip-tag" data-level-match-count="L300">{_lvl_count_badge("L300")}</span></td>
                        <td><span class="badge-kill-mode">⚡ PRODUCTION DESIGN</span></td>
                        <td>Control planes, IAM/governance bounds, org scaling floors &amp; typed contracts</td>
                        <td>Architect Workbench</td>
                      </tr>
                      <tr class="level-row-clickable" data-level-row="L400" tabindex="0">
                        <td><code>L400</code></td>
                        <td><span class="year-chip-tag" data-level-match-count="L400">{_lvl_count_badge("L400")}</span></td>
                        <td><span class="badge-kill-mode">🚀 DEEP INTERNALS</span></td>
                        <td>Runtime internals, tail-latency budgets, failure modes &amp; Agent Context Packs</td>
                        <td>Architect + Context Export</td>
                      </tr>
                      <tr class="level-row-clickable" data-level-row="L500" tabindex="0">
                        <td><code>L500</code></td>
                        <td><span class="year-chip-tag" data-level-match-count="L500">{_lvl_count_badge("L500")}</span></td>
                        <td><span class="badge-kill-mode">🔬 MASTER CLASS</span></td>
                        <td>Distinguished engineer protocol traces, silicon physics &amp; extreme-scale tradeoffs</td>
                        <td>Architect + Context Export</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </details>
        </section>

{keynotes_section_html}

{announcements_section_html}

{sessions_section_html}
      </div>
    </main>
  </div>

  <div class="search-modal-backdrop" id="search-modal-backdrop" aria-hidden="true">
    <div class="search-dialog-panel" role="dialog" aria-modal="true" aria-label="Search re:Invent Deck">
      <div class="search-dialog-header">
        <span style="color:var(--accent-cyan);font-size:1.1rem;">🔍</span>
        <input type="text" class="search-dialog-input" id="search-dialog-input" placeholder="Search keynotes, broadcasts, sessions, services &amp; AI rules..." autofocus>
      </div>
      <div class="search-dialog-results" id="search-dialog-results"></div>
      <div class="search-dialog-footer">
        <span>Use <kbd>↑</kbd> <kbd>↓</kbd> to navigate</span>
        <span><kbd>Enter</kbd> to select</span>
        <span><kbd>ESC</kbd> to close</span>
      </div>
    </div>
  </div>

  <dialog id="keynote-spotlight-modal" class="keynote-spotlight-dialog" closedby="any" aria-labelledby="keynote-modal-title">
    <div class="keynote-modal-bar">
      <div class="keynote-modal-identity">
        <img id="keynote-modal-avatar" width="46" height="46" class="keynote-modal-avatar" src="./assets/speakers/matt-garman.svg" alt="Keynote Speaker">
        <div class="keynote-modal-headings">
          <div class="keynote-modal-kicker" id="keynote-modal-speaker">re:Invent Keynote Spotlight</div>
          <h1 id="keynote-modal-title" class="keynote-modal-title">Keynote Spotlight</h1>
        </div>
      </div>
      <div class="keynote-modal-controls">
        <div class="keynote-modal-switcher" role="group" aria-label="Switch Keynote Stage">{keynote_switcher_html}</div>
        <button type="button" class="theater-close-btn keynote-modal-close-btn" id="keynote-modal-close" autofocus title="Return to Home Feed (Esc)">✕ Back to Home</button>
      </div>
    </div>
    <div class="keynote-modal-body" id="keynote-modal-body"></div>
  </dialog>

  <dialog id="theater-modal" class="theater-dialog" aria-labelledby="theater-title" aria-modal="true">
    <div class="theater-header-bar">
      <div class="theater-title-cluster">
        <span class="theater-icon">🗺️</span>
        <h3 id="theater-title" class="theater-title">Architecture Canvas</h3>
        <span class="nav-pill" id="theater-tag">Theater Mode</span>
      </div>
      <div class="theater-controls-cluster">
        <button type="button" class="theater-tool-btn" id="theater-zoom-out" title="Zoom Out (−)">−</button>
        <span class="zoom-level-badge" id="theater-zoom-badge">100%</span>
        <button type="button" class="theater-tool-btn" id="theater-zoom-in" title="Zoom In (+)">+</button>
        <button type="button" class="theater-tool-btn" id="theater-zoom-reset" title="Reset Zoom (⟲)">100%</button>
        <button type="button" class="theater-tool-btn" id="theater-zoom-fit" title="Fit to Viewport">Fit</button>
        <button type="button" class="theater-close-btn" id="theater-close-btn" title="Close Theater (Esc)">✕ Close</button>
      </div>
    </div>
    <div class="theater-viewport" id="theater-viewport">
      <div class="theater-content-surface" id="theater-surface"></div>
    </div>
  </dialog>

  <dialog id="artifact-viewer-modal" class="artifact-viewer-dialog" closedby="any" aria-labelledby="artifact-viewer-filename">
    <div class="file-viewer-topbar">
      <div class="file-viewer-left">
        <span class="file-viewer-icon" id="artifact-viewer-icon" aria-hidden="true">🤖</span>
        <div class="file-viewer-title-group">
          <h1 class="file-viewer-filename" id="artifact-viewer-filename">AGENTS.md</h1>
          <div class="file-viewer-subtitle" id="artifact-viewer-subtitle">Structured AI Rules &amp; Constraints</div>
        </div>
      </div>
      <div class="file-viewer-meta">
        <span class="file-meta-pill" id="artifact-lang-badge">MARKDOWN</span>
        <span class="file-meta-pill" id="artifact-lines-badge">0 lines</span>
        <span class="file-meta-pill" id="artifact-size-badge">0 KB</span>
        <span class="file-meta-pill file-buffer-pill" id="artifact-mode-pill">● Ready</span>
      </div>
      <div class="file-viewer-actions">
        <div class="segmented-control" id="artifact-mode-control" role="group" aria-label="View mode">
          <button type="button" class="segment-btn active" data-viewer-mode="preview" aria-pressed="true"><svg class="viewer-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>Preview</span></button>
          <button type="button" class="segment-btn" data-viewer-mode="raw" aria-pressed="false"><svg class="viewer-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg><span>Code / Raw</span></button>
        </div>
        <button type="button" class="broadcast-btn broadcast-btn-compact viewer-action-btn" id="artifact-find-toggle" title="Find inside content (Cmd+F)"><svg class="viewer-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><span>Find</span></button>
        <button type="button" class="broadcast-btn broadcast-btn-compact viewer-action-btn" id="artifact-wrap-btn" aria-pressed="true" title="Toggle soft line wrap"><svg class="viewer-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M3 12h15a3 3 0 1 1 0 6h-4"/><polyline points="16 16 14 18 16 20"/><path d="M3 18h7"/></svg><span id="artifact-wrap-label">Wrap: On</span></button>
        <button type="button" class="broadcast-btn broadcast-btn-accent broadcast-btn-compact viewer-action-btn" id="artifact-copy-btn" title="Copy full raw source to clipboard"><svg class="viewer-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg><span>Copy Source</span></button>
        <button type="button" class="theater-close-btn keynote-modal-close-btn viewer-action-btn" id="artifact-viewer-close" autofocus title="Close Viewer (Esc)"><svg class="viewer-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg><span>Close</span></button>
      </div>
    </div>
    <div class="file-viewer-find-widget" id="artifact-find-bar" hidden>
      <svg class="viewer-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input type="search" id="artifact-find-input" placeholder="Find in file or rule..." aria-label="Find inside viewer">
      <span class="find-count-badge" id="artifact-find-count">0 of 0</span>
      <button type="button" class="find-nav-btn" id="artifact-find-prev" title="Previous match">▲</button>
      <button type="button" class="find-nav-btn" id="artifact-find-next" title="Next match">▼</button>
      <button type="button" class="find-nav-btn" id="artifact-find-close" title="Close Find">✕</button>
    </div>
    <div class="artifact-viewer-body" id="artifact-viewer-body">
      <div class="file-viewer-markdown markdown-body" id="artifact-viewer-markdown"></div>
      <div class="file-viewer-code-container" id="artifact-viewer-code-container" hidden>
        <pre class="code-content-pre wrap-code"><code id="artifact-viewer-code" class="hljs"></code></pre>
      </div>
    </div>
  </dialog>

  <script type="application/json" id="portal-explorer-data">{_safe_json_script(explorer_records)}</script>
  <script type="application/json" id="portal-copy-payloads">{_safe_json_script(copy_payloads)}</script>
  <script type="application/json" id="portal-preview-htmls">{_safe_json_script(preview_htmls)}</script>
  <script src="./app.js"></script>
</body>
</html>
'''


def main():
    global _MERMAID_DIAGRAM_COUNTER
    _MERMAID_DIAGRAM_COUNTER = 0
    anchor_registry: dict[str, str] = {}

    keynotes = build_keynotes_catalog(anchor_registry)
    announcements = build_announcements_catalog(anchor_registry)
    sessions, topics_index = build_sessions_catalog(anchor_registry)

    keynote_topics = [
        {
            "id": k["id"],
            "title": k["title"],
            "session": f"{k['year']} · Keynote · {k['family']}",
            "year": k["year"],
            "level": k["level"],
            "services": k["services"],
        }
        for k in keynotes
    ]
    announcement_topics = [
        {
            "id": a["id"],
            "title": a["title"],
            "session": f"{a['year']} · Launch Broadcast · {a['family']}",
            "year": a["year"],
            "level": a["level"],
            "services": a["services"],
        }
        for a in announcements
    ]
    all_topics_index = keynote_topics + announcement_topics + topics_index
    html_page = generate_html(keynotes, announcements, sessions, all_topics_index)

    DOCS_SITE_DIR.mkdir(parents=True, exist_ok=True)
    index_path = DOCS_SITE_DIR / "index.html"
    index_path.write_text(html_page, encoding="utf-8")
    print(f"✅ Generated {index_path} ({index_path.stat().st_size / 1024:.1f} KB)")

    years = sorted(
        {s["year"] for s in sessions} | {a["year"] for a in announcements} | {k["year"] for k in keynotes},
        reverse=True,
    )
    manifest_keynotes = [
        {
            "id": k["id"],
            "slug": k["slug"],
            "format": "keynote",
            "year": k["year"],
            "level": k["level"],
            "title": k["title"],
            "impact": k["impact"],
            "family": k["family"],
            "services": k["services"],
            "launches_search": " · ".join(
                f"{item.get('title', '')} ({item.get('pillar', '')})"
                for item in k.get("launches", [])
            ),
            "speakers": [f"{sp['name']} ({sp['title']})" if sp["title"] else sp["name"] for sp in k.get("speakers", [])],
            "control_mode": k["control_mode"],
            "linked_sessions": k["linked_sessions"],
        }
        for k in keynotes
    ]
    manifest_announcements = [
        {
            "id": a["id"],
            "slug": a["slug"],
            "format": a.get("format", "brief"),
            "year": a["year"],
            "level": a["level"],
            "title": a["title"],
            "impact": a["impact"],
            "family": a["family"],
            "speakers": [f"{sp['name']} ({sp['title']})" if sp["title"] else sp["name"] for sp in a.get("speakers", [])],
            "control_mode": a["control_mode"],
            "linked_sessions": a["linked_sessions"],
        }
        for a in announcements
    ]
    manifest_sessions = [
        {
            "slug": s["slug"],
            "id": s["id"],
            "name": s["name"],
            "year": s["year"],
            "level": s["level"],
            "family": s["family"],
            "speakers": [f"{sp['name']} ({sp['title']})" if sp["title"] else sp["name"] for sp in s.get("speakers", [])],
            "control_mode": s["control_mode"],
            "linked_announcements": s["linked_announcements"],
            "topic_count": len(s["modules"]) + (1 if s["overview_html"] else 0),
        }
        for s in sessions
    ]

    manifest_data = {
        "version": "2.2.0",
        "years": years,
        "total_keynotes": len(manifest_keynotes),
        "total_announcements": len(manifest_announcements),
        "total_chapters": len(manifest_sessions),
        "total_sessions": len(manifest_sessions),
        "total_topics": len(all_topics_index),
        "keynotes": manifest_keynotes,
        "announcements": manifest_announcements,
        "sessions": manifest_sessions,
        "topics": all_topics_index,
    }
    for out_dir in (CATALOG_DIR, DOCS_SITE_DIR / "catalog"):
        out_dir.mkdir(parents=True, exist_ok=True)
        (out_dir / "manifest.json").write_text(json.dumps(manifest_data, indent=2), encoding="utf-8")
    print(f"✅ Generated {CATALOG_DIR / 'manifest.json'}")


if __name__ == "__main__":
    main()
