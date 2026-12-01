#!/usr/bin/env python3
"""
==============================================================================
build-docs.py — Zero-Dependency AWS re:Invent Living Documentation Compiler
Compiles 00 - Compendium foundations and curated annual re:Invent sessions
(<YEAR>/<Session Folder>/) into a Year 2500 static GitHub Pages Portal
matching the exact UX, behaviors, and 16-gate engineering invariants of vadde/DSA.
==============================================================================
"""

import html
import json
import re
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

    if clean_url.startswith("http://") or clean_url.startswith("https://"):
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
    """Zero-dependency Markdown-to-HTML compiler matching DSA portal markup."""
    global _MERMAID_DIAGRAM_COUNTER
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
                <button class="copy-btn" onclick="navigator.clipboard.writeText(this.closest('.dna-skeleton-box').querySelector('pre code').innerText);this.innerText='Copied!';setTimeout(()=>this.innerText='Copy',1600);">Copy</button>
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

        if in_list and not (stripped.startswith("- ") or stripped.startswith("* ") or re.match(r"^\d+\.\s", stripped)):
            out_lines.append(f"</{list_type}>")
            in_list = False
            list_type = None

        if not stripped:
            out_lines.append("")
            continue

        if stripped.startswith("__BLOCK_PLACEHOLDER_") or stripped.startswith("__MATH_PLACEHOLDER_"):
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

        if stripped.startswith("- ") or stripped.startswith("* "):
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

        if stripped.startswith('<div class="table-wrapper">') or stripped.startswith("<table>") or stripped.startswith("</div>"):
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


def build_compendium(anchor_registry: dict[str, str]):
    """Compile foundational AWS re:Invent playbooks from 00 - Compendium/."""
    comp_dir = ROOT_DIR / "00 - Compendium"
    modules = []
    if not comp_dir.exists():
        return modules

    chapters = []
    for md_file in sorted(comp_dir.glob("*.md")):
        if md_file.name == "README.md":
            continue
        raw = md_file.read_text(encoding="utf-8")
        title_m = re.search(r"^#\s*(.+)", raw, re.MULTILINE)
        title = title_m.group(1).strip() if title_m else md_file.stem.replace("_", " ").title()
        mod_id = f"fund-comp-{md_file.stem}"
        anchor_registry[md_file.stem] = mod_id
        chapters.append({
            "id": mod_id,
            "file": md_file.name,
            "title": title,
            "badge": "Playbook",
            "services": "AWS Well-Architected, Security, Governance",
            "html": render_markdown(raw, anchor_registry),
            "code": "",
        })

    for py_file in sorted(comp_dir.glob("*.py")):
        py_code = py_file.read_text(encoding="utf-8")
        meta = parse_python_module_meta(py_code)
        title = meta["title"] or py_file.stem.replace("_", " ").title()
        mod_id = f"fund-ref-{py_file.stem}"
        anchor_registry[py_file.stem] = mod_id
        summary_html = f'<p class="md-p">{html.escape(meta["summary"])}</p>' if meta["summary"] else ""
        chapters.append({
            "id": mod_id,
            "file": py_file.name,
            "title": title,
            "badge": meta["level"],
            "services": meta["services"] or "Security",
            "html": summary_html,
            "code": meta["code"],
        })

    if chapters:
        modules.append({
            "id": "sec-compendium-playbook",
            "name": "000. AWS re:Invent Compendium & Standards",
            "icon": "🏛️",
            "badge": f"{len(chapters)} Guides",
            "family": "Security",
            "chapters": chapters,
        })

    return modules


def build_sessions_catalog(anchor_registry: dict[str, str]):
    """Compile all curated <YEAR>/<Session Folder>/ directories containing Markdown or code."""
    year_dirs = sorted(
        [d for d in ROOT_DIR.iterdir() if d.is_dir() and re.match(r"^\d{4}$", d.name)],
        reverse=True,
    )

    sessions = []
    topics_index = []

    for ydir in year_dirs:
        year = ydir.name
        session_dirs = sorted([d for d in ydir.iterdir() if d.is_dir()])
        for sdir in session_dirs:
            # Skip raw-screenshot-only folders until curated Markdown/code exists
            md_files = sorted([f for f in sdir.rglob("*.md") if "_internal" not in f.parts])
            py_files = sorted([f for f in sdir.rglob("*.py") if "_internal" not in f.parts and "__pycache__" not in f.parts])
            if not md_files and not py_files:
                continue

            session_name = sdir.name
            session_id = f"session-{year}-{slugify(session_name)}"
            level = extract_level(session_name)

            overview_file = next((f for f in md_files if f.name.lower() in {"readme.md", "overview.md", "session.md"}), None)
            overview_raw = overview_file.read_text(encoding="utf-8") if overview_file else ""
            overview_html = render_markdown(overview_raw, anchor_registry) if overview_raw else ""

            family = get_family_for_session(session_name, overview_raw[:600])
            modules_list = []

            for md_file in md_files:
                if md_file == overview_file:
                    continue
                raw = md_file.read_text(encoding="utf-8")
                title_m = re.search(r"^#\s*(.+)", raw, re.MULTILINE)
                title = title_m.group(1).strip() if title_m else md_file.stem.replace("_", " ").title()
                mod_id = f"topic-{year}-{slugify(sdir.name)}-{slugify(md_file.stem)}"
                anchor_registry[md_file.stem] = mod_id
                modules_list.append({
                    "id": mod_id,
                    "title": title,
                    "badge": level,
                    "html": render_markdown(raw, anchor_registry),
                    "code": "",
                    "services": family,
                })
                topics_index.append({
                    "id": mod_id,
                    "title": title,
                    "session": f"{year} · {session_name}",
                    "level": level,
                    "services": family,
                })

            for py_file in py_files:
                py_code = py_file.read_text(encoding="utf-8")
                meta = parse_python_module_meta(py_code)
                title = meta["title"] or py_file.stem.replace("_", " ").title()
                mod_id = f"topic-{year}-{slugify(sdir.name)}-{slugify(py_file.stem)}"
                anchor_registry[py_file.stem] = mod_id
                summary_html = f'<p class="md-p">{html.escape(meta["summary"])}</p>' if meta["summary"] else ""
                modules_list.append({
                    "id": mod_id,
                    "title": title,
                    "badge": meta["level"] or level,
                    "html": summary_html,
                    "code": meta["code"],
                    "services": meta["services"] or family,
                })
                topics_index.append({
                    "id": mod_id,
                    "title": title,
                    "session": f"{year} · {session_name}",
                    "level": meta["level"] or level,
                    "services": meta["services"] or family,
                })

            if overview_file and not modules_list:
                # Index the primary overview under topics so Cmd+K finds it directly
                topics_index.append({
                    "id": session_id,
                    "title": session_name,
                    "session": f"{year} · {family}",
                    "level": level,
                    "services": family,
                })

            sessions.append({
                "id": session_id,
                "slug": f"{year}/{session_name}",
                "year": year,
                "name": f"{year} · {session_name}",
                "level": level,
                "family": family,
                "overview_html": overview_html,
                "modules": modules_list,
            })

    return sessions, topics_index


def generate_html(compendium_modules, sessions, all_topics_index) -> str:
    family_counts = {fam: 0 for fam in FAMILIES}
    for s in sessions:
        fam = s["family"]
        if fam in family_counts:
            family_counts[fam] += 1

    family_chips_html = []
    for fam, fdata in FAMILIES.items():
        fam_icon = fdata["icon"]
        fam_count = family_counts.get(fam, 0)
        family_chips_html.append(f'''
        <button class="family-chip" data-family-target="{fam}">
          <span class="family-chip-name">{fam_icon} {fam}</span>
          <span class="family-count-badge">{fam_count}</span>
        </button>
        ''')
    family_chips_sidebar_html = "".join(family_chips_html)

    family_radar_cards = []
    for fam, fdata in FAMILIES.items():
        fam_icon = fdata["icon"]
        fam_count = family_counts.get(fam, 0)
        badge_text = f"{fam_count} Sessions" if fam_count != 1 else "1 Session"
        family_radar_cards.append(f'''
        <div class="family-radar-card" data-family-card="{fam}">
          <div class="family-card-top">
            <span class="family-name">{fam_icon} {fam}</span>
            <span class="family-count-badge" style="font-size:0.75rem;padding:3px 8px;">{badge_text}</span>
          </div>
          <div class="family-gut-say">{fdata["desc"]}</div>
        </div>
        ''')
    family_radar_grid_html = "".join(family_radar_cards)

    # Sidebar Navigation Tree HTML
    sidebar_parts = ['<div class="nav-tree-section-title">🏛️ Pillar 0 · Compendium Playbook</div>']
    for mod in compendium_modules:
        mod_id = mod["id"]
        items_html = [
            f'<a href="#{ch["id"]}" class="nav-tree-link">{html.escape(ch["title"])}</a>'
            for ch in mod["chapters"]
        ]
        sidebar_parts.append(f'''
        <div class="nav-tree-group" id="nav-group-{mod_id}" data-family="{mod["family"]}">
          <div class="nav-tree-header" data-target="#{mod_id}">
            <div class="tree-title-group">
              <span class="tree-chevron">▶</span>
              <span class="tree-icon">{mod["icon"]}</span>
              <span class="tree-title-text">{html.escape(mod["name"])}</span>
            </div>
            <span class="nav-pill">{mod["badge"]}</span>
          </div>
          <div class="nav-tree-children">
            {''.join(items_html)}
          </div>
        </div>
        ''')

    sidebar_parts.append(f'<div class="nav-tree-section-title">☁️ Curated Sessions ({len(sessions)})</div>')
    if sessions:
        for s in sessions:
            fam_icon = FAMILIES.get(s["family"], {}).get("icon", "☁️")
            mod_links = []
            if s["overview_html"]:
                mod_links.append(
                    f'<a href="#{s["id"]}" class="nav-tree-link" style="color:var(--accent-cyan);font-weight:600;">📖 Session Brief &amp; Architecture</a>'
                )
            for m in s["modules"]:
                mod_links.append(f'<a href="#{m["id"]}" class="nav-tree-link">{html.escape(m["title"])}</a>')
            sidebar_parts.append(f'''
            <div class="nav-tree-group" data-family="{s["family"]}" id="nav-group-{s["id"]}">
              <div class="nav-tree-header" data-target="#{s["id"]}">
                <div class="tree-title-group">
                  <span class="tree-chevron">▶</span>
                  <span class="tree-icon">{fam_icon}</span>
                  <span class="tree-title-text">{html.escape(s["name"])}</span>
                </div>
                <span class="nav-pill">{s["level"]}</span>
              </div>
              <div class="nav-tree-children">
                {''.join(mod_links)}
              </div>
            </div>
            ''')
    else:
        sidebar_parts.append(
            '<div style="padding:10px 12px;font-size:0.78rem;color:var(--text-dim);">Awaiting first curated session deep dive under <code>2026/</code>.</div>'
        )

    sidebar_tree_html = "\n".join(sidebar_parts)

    # Main Content Chapters
    content_parts = []
    for mod in compendium_modules:
        inner_items = []
        for ch in mod["chapters"]:
            code_block_html = ""
            if ch["code"]:
                code_block_html = f'''
                <div class="dna-skeleton-box">
                  <div class="dna-skeleton-header">
                    <span class="dna-label dna-label-code">⚡ Python 3.12+ Reference Baseline ({html.escape(ch["file"])})</span>
                    <button class="copy-btn" onclick="navigator.clipboard.writeText(this.closest('.dna-skeleton-box').querySelector('pre code').innerText);this.innerText='Copied!';setTimeout(()=>this.innerText='Copy',1600);">Copy</button>
                  </div>
                  <div class="code-container">
                    <pre><code class="language-python">{html.escape(clean_code_content(ch["code"]))}</code></pre>
                  </div>
                </div>'''
            inner_items.append(f'''
            <details class="problem-card" id="{ch["id"]}">
              <summary class="problem-summary">
                <div class="problem-left-cluster">
                  <span class="difficulty-pill diff-easy">{html.escape(ch["badge"])}</span>
                  <span class="problem-title">{html.escape(ch["title"])}</span>
                </div>
                <span class="problem-chevron">▶</span>
              </summary>
              <div class="problem-details-body">
                {ch["html"]}
                {code_block_html}
              </div>
            </details>
            ''')

        content_parts.append(f'''
        <section class="pattern-chapter is-collapsed" id="{mod["id"]}" data-family="{mod["family"]}">
          <div class="chapter-header-bar" data-target="#{mod["id"]}">
            <div class="chapter-header-left">
              <span class="chapter-chevron">▶</span>
              <span class="tree-icon" style="font-size:1.3rem;">{mod["icon"]}</span>
              <h2 class="chapter-title">{html.escape(mod["name"])}</h2>
            </div>
            <div class="chapter-header-right">
              <span class="hero-tag">{html.escape(mod["badge"])}</span>
              <button class="chapter-toggle-btn">Expand</button>
            </div>
          </div>
          <div class="chapter-content-body">
            {''.join(inner_items)}
          </div>
        </section>
        ''')

    for s in sessions:
        fam_icon = FAMILIES.get(s["family"], {}).get("icon", "☁️")
        mods_html = []
        for m in s["modules"]:
            code_block_html = ""
            if m["code"]:
                code_block_html = f'''
                <div class="dna-skeleton-box">
                  <div class="dna-skeleton-header">
                    <span class="dna-label dna-label-code">⚡ Python 3.12+ Implementation</span>
                    <button class="copy-btn" onclick="navigator.clipboard.writeText(this.closest('.dna-skeleton-box').querySelector('pre code').innerText);this.innerText='Copied!';setTimeout(()=>this.innerText='Copy',1600);">Copy</button>
                  </div>
                  <div class="code-container">
                    <pre><code class="language-python">{html.escape(clean_code_content(m["code"]))}</code></pre>
                  </div>
                </div>'''
            mods_html.append(f'''
            <details class="problem-card" id="{m["id"]}">
              <summary class="problem-summary">
                <div class="problem-left-cluster">
                  <span class="difficulty-pill diff-medium">{html.escape(m["badge"])}</span>
                  <span class="problem-title">{html.escape(m["title"])}</span>
                </div>
                <span class="problem-chevron">▶</span>
              </summary>
              <div class="problem-details-body">
                {m["html"]}
                {code_block_html}
              </div>
            </details>
            ''')

        overview_block = ""
        if s["overview_html"]:
            overview_block = (
                f'<details class="theory-details" open><summary class="theory-summary">'
                f'<span style="font-family:var(--font-mono);font-size:0.8rem;color:var(--accent-cyan);font-weight:700;">'
                f'📖 SESSION SYNTHESIS &amp; ARCHITECTURE</span><span class="problem-chevron">▶</span></summary>'
                f'<div class="theory-body-wrapper">{s["overview_html"]}</div></details>'
            )

        content_parts.append(f'''
        <section class="pattern-chapter is-collapsed" id="{s["id"]}" data-family="{s["family"]}">
          <div class="chapter-header-bar" data-target="#{s["id"]}">
            <div class="chapter-header-left">
              <span class="chapter-chevron">▶</span>
              <span class="tree-icon" style="font-size:1.3rem;">{fam_icon}</span>
              <h2 class="chapter-title">{html.escape(s["name"])}</h2>
            </div>
            <div class="chapter-header-right">
              <span class="hero-tag">{html.escape(s["family"])}</span>
              <span class="nav-pill">{html.escape(s["level"])}</span>
              <button class="chapter-toggle-btn">Expand</button>
            </div>
          </div>
          <div class="chapter-content-body">
            {overview_block}
            <div class="problems-catalog">
              {''.join(mods_html)}
            </div>
          </div>
        </section>
        ''')

    all_chapters_html = "\n".join(content_parts)
    total_chapters = len(compendium_modules) + len(sessions)
    total_modules = len(all_topics_index)
    total_diagrams = _MERMAID_DIAGRAM_COUNTER + 1  # +1 for master hero flowchart

    return f'''<!DOCTYPE html>
<html lang="en" data-theme="liquid">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AWS re:Invent Compendium — Cloud Architecture &amp; Agentic Systems Command Deck</title>
  <meta name="description" content="Curated AWS re:Invent annual architecture compendium featuring Agentic AI, Zero-Trust Security, Data Foundations, and Well-Architected deep dives.">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%2300f2fe'/%3E%3Cstop offset='1' stop-color='%23a855f7'/%3E%3Cstop offset='1' stop-color='%23ff4de1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='16' fill='url(%23g)'/%3E%3Ctext x='50%25' y='56%25' font-family='sans-serif' font-size='22' font-weight='900' fill='white' text-anchor='middle' dominant-baseline='middle'%3EAWS%3C/text%3E%3C/svg%3E">

  <link rel="stylesheet" href="./style.css">

  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>

  <script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"></script>
  <script>
    mermaid.initialize({{
      startOnLoad: false,
      theme: 'dark',
      themeVariables: {{
        darkMode: true,
        background: 'transparent',
        primaryColor: '#00f2fe',
        primaryBorderColor: '#00f2fe',
        primaryTextColor: '#f1f5f9',
        lineColor: '#a855f7',
        fontFamily: 'Inter, system-ui, sans-serif'
      }}
    }});
  </script>
</head>
<body>
  <div class="canvas-ambient-halo" aria-hidden="true">
    <div class="halo-orb-pointer" id="halo-orb"></div>
    <div class="halo-orb-aurora"></div>
  </div>

  <header class="header-glass">
    <div class="header-left-cluster">
      <button class="mobile-nav-toggle" id="mobile-nav-toggle" aria-label="Open Navigation">☰</button>
      <button class="sidebar-dock-toggle" id="sidebar-dock-toggle" aria-label="Toggle Navigation Sidebar" title="Toggle Sidebar (⌘B / [)">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="9" y1="3" x2="9" y2="21"></line>
        </svg>
      </button>
      <a href="#" class="brand-badge">
        <div class="brand-logo-icon">☁️</div>
        <div class="brand-text-group">
          <span class="brand-title">AWS RE:INVENT</span>
          <span class="brand-subtitle">Annual Cloud &amp; Agentic Compendium</span>
        </div>
      </a>
    </div>

    <div class="header-telemetry-cluster">
      <div class="telemetry-chip">
        <span class="pulse-dot"></span>
        <span>CHAPTERS: <strong>{total_chapters}</strong></span>
      </div>
      <div class="telemetry-chip">
        <span>SESSIONS: <strong>{len(sessions)}</strong></span>
      </div>
      <div class="telemetry-chip">
        <span>MODULES: <strong>{total_modules}</strong></span>
      </div>
      <div class="telemetry-chip">
        <span>DIAGRAMS: <strong>{total_diagrams}</strong></span>
      </div>
    </div>

    <div class="header-controls-cluster">
      <button class="hud-search-btn" id="hud-search-trigger" title="Global Fuzzy Search (⌘K)">
        <span>Search sessions...</span>
        <span class="kbd-shortcut">⌘K</span>
      </button>

      <div class="theme-picker-group">
        <button class="theme-pill-btn active" data-theme-set="liquid" title="Deep Space Liquid Glass">Liquid</button>
        <button class="theme-pill-btn" data-theme-set="mica" title="Fluent Aero Mica">Mica</button>
        <button class="theme-pill-btn" data-theme-set="holo" title="Holo 2050 Cyberpunk">Holo</button>
        <button class="theme-pill-btn" data-theme-set="matrix" title="Matrix Obsidian">Matrix</button>
      </div>

      <div class="hud-zoom-stepper" id="hud-zoom-stepper" role="group" aria-label="Reading Canvas Zoom &amp; Fit Controls">
        <button class="zoom-btn zoom-out" id="zoom-out-btn" aria-label="Zoom Out" title="Zoom Out (Alt+−)">−</button>
        <button class="zoom-level-badge" id="zoom-level-badge" aria-label="Current Zoom Level (Click to Reset)" title="Click to Reset (100%)">100%</button>
        <button class="zoom-btn zoom-in" id="zoom-in-btn" aria-label="Zoom In" title="Zoom In (Alt++)">+</button>
        <button class="zoom-fit-btn" id="zoom-fit-btn" aria-label="Fit to Screen Width" title="Dynamic Fit to Screen Width (Alt+F)">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
          <span>Fit</span>
        </button>
      </div>

      <button class="hud-tool-btn" id="audio-toggle-btn" title="Toggle Audio Feedback">🔊</button>
      <a href="https://github.com/vadde/re-Invent" target="_blank" rel="noopener" class="hud-tool-btn" title="View Source on GitHub">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
      </a>
    </div>
  </header>

  <div class="layout-container">
    <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop" aria-hidden="true"></div>
    <button class="floating-sidebar-toggle" id="floating-sidebar-toggle" aria-label="Open Navigation Sidebar" title="Open Sidebar (⌘B / [)">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="9" y1="3" x2="9" y2="21"></line>
        <path d="m13 15 3-3-3-3"></path>
      </svg>
    </button>
    <button class="floating-back-to-top" id="floating-back-to-top" aria-label="Back to top" title="Back to Top (Home)">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m18 15-6-6-6 6"></path>
      </svg>
    </button>

    <aside class="sidebar" id="main-sidebar">
      <div class="sidebar-search-row">
        <div class="sidebar-search-box">
          <span class="sidebar-search-icon">🔍</span>
          <input type="text" class="sidebar-search-input" id="sidebar-filter-input" placeholder="Filter sessions, tracks &amp; guides...">
        </div>
        <button class="sidebar-collapse-pill sidebar-close-btn" id="sidebar-close-btn" aria-label="Close navigation sidebar" title="Collapse sidebar (⌘B / [)">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="3" x2="9" y2="21"></line>
            <path d="m14 9-3 3 3 3"></path>
          </svg>
        </button>
      </div>

      <div class="tree-controls-bar">
        <button class="mini-tool-btn" id="sidebar-expand-all">⊞ Expand All</button>
        <button class="mini-tool-btn" id="sidebar-collapse-all">⊟ Collapse All</button>
      </div>

      <div class="family-filter-container">
        <div class="family-filter-header">
          <span>7 Architecture Families</span>
          <button id="clear-family-filter" style="background:none;border:none;color:var(--accent-cyan);cursor:pointer;font-size:0.7rem;">Reset</button>
        </div>
        <div class="family-filter-chips">
{family_chips_sidebar_html}
        </div>
      </div>

      <nav id="sidebar-tree">
{sidebar_tree_html}
      </nav>
    </aside>

    <div class="sidebar-resizer" id="sidebar-resizer" role="separator" aria-orientation="vertical" aria-label="Resize navigation sidebar" title="Drag to adjust sidebar width (Double-click to reset)"></div>

    <main class="content-area">
      <div class="stage-wrapper">
        <section class="command-deck-hero" id="sec-hero">
          <div class="hero-eyebrow-cluster">
            <span class="hero-tag">AWS RE:INVENT ANNUAL COMPENDIUM</span>
            <span class="nav-pill">Zero-Trust Curated Portfolio</span>
          </div>
          <h1 class="hero-headline">The AWS re:Invent Architecture Deck</h1>
          <p class="hero-subdeck">
            <em>"Capture raw slide evidence privately. Distill architectural truth, security boundaries, and trade-offs publicly."</em>
          </p>

          <div class="three-pillars-grid">
            <div class="pillar-card">
              <span class="pillar-badge">Pillar 0 · Evidence</span>
              <h3 class="pillar-title">Private Raw Capture</h3>
              <p class="pillar-desc">Slide screenshots and session captures stay strictly git-ignored locally while feeding structured technical distillation.</p>
            </div>
            <div class="pillar-card">
              <span class="pillar-badge">Pillar 1 · Blueprints</span>
              <h3 class="pillar-title">7 Cloud Families</h3>
              <p class="pillar-desc">Agentic AI, Zero-Trust Security, Data Foundations, Serverless Silicon, Networking, DevEx Modernization, and AI ROI.</p>
            </div>
            <div class="pillar-card">
              <span class="pillar-badge">Pillar 2 · Verification</span>
              <h3 class="pillar-title">16-Gate Living Portal</h3>
              <p class="pillar-desc">Automated Gitleaks, link-containment, Mermaid theater diagrams, KaTeX math, and UAX #11 box checks before publish.</p>
            </div>
          </div>
        </section>

        <div class="reading-controls-bar">
          <div class="mode-toggles-cluster">
            <button class="mode-btn" id="btn-expand-all" title="Expand all chapters">⊞ Expand All</button>
            <button class="mode-btn active" id="btn-focus-mode" title="Focus mode: Only expand one chapter at a time">🎯 Focus Mode</button>
            <button class="mode-btn" id="btn-collapse-all" title="Collapse all chapters">⊟ Collapse All</button>
          </div>
          <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-dim);">
            Click chapter headers to toggle accordion
          </div>
        </div>

        <section class="sift-interactive-panel" id="sec-sift">
          <div class="section-hud-header">
            <div class="section-hud-title">
              <span>⚡</span>
              <span>Architecture Triage Radar — Pattern &amp; Guardrail Finder</span>
            </div>
            <span class="hero-tag">Well-Architected Radar</span>
          </div>
          <p style="font-size:0.92rem;color:var(--text-muted);">
            Select your primary workload domain, architectural goal, and depth level to surface the canonical AWS re:Invent blueprint and security invariant.
          </p>

          <div class="sift-simulator-box">
            <div class="sift-input-group">
              <label class="sift-input-label">1. Workload Domain</label>
              <select class="sift-select" id="sift-input-type">
                <option value="agentic_ai">Agentic AI &amp; Bedrock AgentCore</option>
                <option value="data_foundation">Enterprise Data &amp; Context Plane</option>
                <option value="modernization">Modernization &amp; AI-Native SDLC</option>
                <option value="compute_edge">Compute, Nitro &amp; Serverless</option>
                <option value="leadership">Teams, Governance &amp; AI Value</option>
              </select>
            </div>

            <div class="sift-input-group">
              <label class="sift-input-label">2. Primary Concern</label>
              <select class="sift-select" id="sift-target-goal">
                <option value="security_boundary">Zero-Trust Boundary &amp; Identity</option>
                <option value="data_foundation">Grounding &amp; Lineage Governance</option>
                <option value="cost_perf">Latency SLA &amp; Cost Optimization</option>
                <option value="roi_value">Predicting &amp; Proving Value (ROI)</option>
              </select>
            </div>

            <div class="sift-input-group">
              <label class="sift-input-label">3. Depth Level</label>
              <select class="sift-select" id="sift-constraint-n">
                <option value="l300">L300 (Advanced Architecture)</option>
                <option value="l400">L400 (Deep Internals &amp; Failure Modes)</option>
                <option value="l200">L200 (Applied Solution Pattern)</option>
              </select>
            </div>
          </div>

          <div class="sift-output-deck" id="sift-recommendation-card">
            <div class="sift-output-header">
              <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--accent-cyan);text-transform:uppercase;">Recommended Architecture Blueprint</span>
              <span class="nav-pill" id="sift-family-pill">🤖 Agentic AI · 🛡️ Security</span>
            </div>
            <div class="sift-matched-pattern" id="sift-matched-name">AgentCore Identity + Policy Isolation Boundary</div>
            <div class="sift-mantra-box" id="sift-mantra-text">
              "Never rely on prompt instructions for authorization. Enforce IAM least-privilege, OAuth delegation, and tool-level guardrails at the control plane."
            </div>
          </div>
        </section>

        <section class="sift-interactive-panel" id="sec-families">
          <div class="section-hud-header">
            <div class="section-hud-title">
              <span>🧭</span>
              <span>The 7 AWS re:Invent Architecture Families</span>
            </div>
            <span class="hero-tag">Domain Taxonomy</span>
          </div>
          <p style="font-size:0.92rem;color:var(--text-muted);">
            <em>"Every session distills into one of seven durable cloud architecture domains across annual conferences."</em>
          </p>
          <div class="families-radar-grid">
{family_radar_grid_html}
          </div>
        </section>

        <section class="canvas-container" id="sec-flowchart">
          <div class="canvas-header-bar">
            <span class="canvas-type-tag">🗺️ Screenshot-to-Portfolio Curation &amp; Security Pipeline</span>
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
              <pre class="mermaid" id="mermaid-diagram-master-flowchart">
flowchart TD
    RAW["📸 Raw Slide Captures\n2026/Day-N__L300 - Session/\n(Git-Ignored Local Only)"] --> CURATE["🧠 Session Synthesis\nExtract Architecture + Trade-offs\nSanitize IDs &amp; PII"]
    CURATE --> MD["📝 Curated Markdown &amp; Code\nREADME.md + Mermaid + KaTeX\n(Tracked on Feature Branch)"]
    MD --> GATE["🛡️ Local + CI 16-Gate Suite\nGitleaks + Ruff + Hygiene\nBoxes + Links + Dynamic Zoom"]
    GATE --> PR["🔀 Protected PR to main\nCODEOWNERS + Strict Checks"]
    PR --> PAGES["🚀 GitHub Pages Deploy\nvadde.github.io/re-Invent/"]
              </pre>
            </div>
          </div>
          <div class="canvas-caption">End-to-end curation security boundary &amp; GitHub Pages publishing pipeline</div>
        </section>

        <section class="sift-interactive-panel" id="sec-triage">
          <div class="section-hud-header">
            <div class="section-hud-title">
              <span>⚡</span>
              <span>Session Level &amp; Architecture Extraction Triage</span>
            </div>
            <span class="hero-tag">Curation Standards</span>
          </div>

          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Audience &amp; Depth</th>
                  <th>Extraction Focus</th>
                  <th>Required Portal Artifacts</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>L000 / L100</code></td>
                  <td>Keynotes &amp; Vision</td>
                  <td>Strategic shifts, new AWS launches, directional bets</td>
                  <td>Executive TL;DR + Launch Matrix</td>
                </tr>
                <tr>
                  <td><code>L200</code></td>
                  <td>Introductory Solutions</td>
                  <td>Service capabilities, integration patterns, use-case fit</td>
                  <td>Reference Topology + Trade-off Table</td>
                </tr>
                <tr>
                  <td><code>L300</code></td>
                  <td><span class="badge-kill-mode">⚡ ADVANCED DESIGN</span></td>
                  <td>Control vs data planes, IAM boundaries, scaling limits</td>
                  <td>Mermaid Architecture + Failure Modes + Code</td>
                </tr>
                <tr>
                  <td><code>L400</code></td>
                  <td><span class="badge-kill-mode">🚀 DEEP INTERNALS</span></td>
                  <td>Kernel/protocol internals, p99 tail math, blast radius</td>
                  <td>KaTeX Bounds + Deep-Dive Modules + Benchmarks</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div id="all-pattern-chapters">
{all_chapters_html}
        </div>
      </div>
    </main>
  </div>

  <div class="search-modal-backdrop" id="search-modal-backdrop" aria-hidden="true">
    <div class="search-dialog-panel" role="dialog" aria-modal="true" aria-label="Search AWS re:Invent Compendium">
      <div class="search-dialog-header">
        <span style="color:var(--accent-cyan);font-size:1.1rem;">🔍</span>
        <input type="text" class="search-dialog-input" id="search-dialog-input" placeholder="Search sessions, tracks, AWS services &amp; playbooks..." autofocus>
      </div>
      <div class="search-dialog-results" id="search-dialog-results"></div>
      <div class="search-dialog-footer">
        <span>Use <kbd>↑</kbd> <kbd>↓</kbd> to navigate</span>
        <span><kbd>Enter</kbd> to select</span>
        <span><kbd>ESC</kbd> to close</span>
      </div>
    </div>
  </div>

  <dialog id="theater-modal" class="theater-dialog" aria-labelledby="theater-title" aria-modal="true">
    <div class="theater-header-bar">
      <div class="theater-title-cluster">
        <span class="theater-icon">🗺️</span>
        <h3 id="theater-title" class="theater-title">Architecture Canvas</h3>
        <span class="nav-pill" id="theater-tag">Theater Mode</span>
      </div>
      <div class="theater-controls-cluster">
        <button class="theater-tool-btn" id="theater-zoom-out" title="Zoom Out (−)">−</button>
        <span class="zoom-level-badge" id="theater-zoom-badge">100%</span>
        <button class="theater-tool-btn" id="theater-zoom-in" title="Zoom In (+)">+</button>
        <button class="theater-tool-btn" id="theater-zoom-reset" title="Reset Zoom (⟲)">100%</button>
        <button class="theater-tool-btn" id="theater-zoom-fit" title="Fit to Viewport">Fit</button>
        <button class="theater-close-btn" id="theater-close-btn" title="Close Theater (Esc)">✕ Close</button>
      </div>
    </div>
    <div class="theater-viewport" id="theater-viewport">
      <div class="theater-content-surface" id="theater-surface"></div>
    </div>
  </dialog>

  <script src="./app.js"></script>
</body>
</html>
'''


def main():
    global _MERMAID_DIAGRAM_COUNTER
    _MERMAID_DIAGRAM_COUNTER = 0
    anchor_registry: dict[str, str] = {}

    compendium_modules = build_compendium(anchor_registry)
    sessions, topics_index = build_sessions_catalog(anchor_registry)

    # Ensure compendium chapters are searchable in Cmd+K too
    compendium_topics = []
    for mod in compendium_modules:
        for ch in mod["chapters"]:
            compendium_topics.append({
                "id": ch["id"],
                "title": ch["title"],
                "session": mod["name"],
                "level": ch["badge"],
                "services": ch.get("services", mod["family"]),
            })

    all_topics_index = compendium_topics + topics_index
    html_page = generate_html(compendium_modules, sessions, all_topics_index)

    DOCS_SITE_DIR.mkdir(parents=True, exist_ok=True)
    index_path = DOCS_SITE_DIR / "index.html"
    index_path.write_text(html_page, encoding="utf-8")
    print(f"✅ Generated {index_path} ({index_path.stat().st_size / 1024:.1f} KB)")

    CATALOG_DIR.mkdir(parents=True, exist_ok=True)
    manifest_path = CATALOG_DIR / "manifest.json"
    manifest_sessions = [
        {
            "slug": "00 - Compendium",
            "id": mod["id"],
            "name": mod["name"],
            "year": "Core",
            "level": "Playbook",
            "family": mod["family"],
            "topic_count": len(mod["chapters"]),
        }
        for mod in compendium_modules
    ] + [
        {
            "slug": s["slug"],
            "id": s["id"],
            "name": s["name"],
            "year": s["year"],
            "level": s["level"],
            "family": s["family"],
            "topic_count": len(s["modules"]) + (1 if s["overview_html"] else 0),
        }
        for s in sessions
    ]

    manifest_data = {
        "version": "2.0.0",
        "total_chapters": len(manifest_sessions),
        "total_sessions": len(sessions),
        "total_topics": len(all_topics_index),
        "sessions": manifest_sessions,
        "topics": all_topics_index,
    }
    manifest_path.write_text(json.dumps(manifest_data, indent=2), encoding="utf-8")
    # Also persist inside docs/site/catalog/manifest.json so direct static inspection stays in sync
    docs_catalog_dir = DOCS_SITE_DIR / "catalog"
    docs_catalog_dir.mkdir(parents=True, exist_ok=True)
    (docs_catalog_dir / "manifest.json").write_text(json.dumps(manifest_data, indent=2), encoding="utf-8")
    print(f"✅ Generated {manifest_path} ({manifest_path.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
