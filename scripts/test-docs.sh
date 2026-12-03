#!/usr/bin/env bash
# ==============================================================================
# test-docs.sh — 18-Gate Headless Verification Suite for re-Invent Documentation
# Extends vadde/DSA 16-gate engineering invariants with Vision 2500 Broadcast & Year checks.
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
SITE_DIR="${ROOT_DIR}/_site"
DOCS_SITE_DIR="${ROOT_DIR}/docs/site"

CYAN='\033[0;36m'
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo "╔══════════════════════════════════════════════════════════════════╗"
echo "║  🧪 Running re:Invent Living Documentation 18-Gate Audit Suite   ║"
echo "╚══════════════════════════════════════════════════════════════════╝"

if [ ! -d "${SITE_DIR}" ] || [ ! -f "${SITE_DIR}/index.html" ]; then
  echo -e "${YELLOW}⚡ _site directory not found or incomplete. Building now...${NC}"
  bash "${SCRIPT_DIR}/build-docs.sh"
fi

# Gate 1: Core Assets & Social OpenGraph Card Presence
echo -e "${CYAN}→ 1. Auditing Core Assets & OpenGraph Preview Metadata in _site/...${NC}"
for f in index.html style.css app.js catalog/manifest.json assets/preview.svg assets/preview.png; do
  if [ ! -f "${SITE_DIR}/${f}" ]; then
    echo -e "${RED}❌ Gate 1 Failed: Missing required asset ${SITE_DIR}/${f}${NC}"
    exit 1
  fi
done
python3 -c "
import pathlib, struct
png = pathlib.Path('${SITE_DIR}/assets/preview.png').read_bytes()
assert png[:8] == b'\\x89PNG\\r\\n\\x1a\\n', 'preview.png is not valid PNG'
w, h = struct.unpack('>II', png[16:24])
assert (w, h) == (1200, 630), f'Expected 1200x630 OpenGraph image, got {w}x{h}'
html = pathlib.Path('${SITE_DIR}/index.html').read_text(encoding='utf-8')
for marker in ('property=\"og:title\"', 'property=\"og:description\"', 'property=\"og:image\"', 'name=\"twitter:card\"', 'assets/preview.png'):
    assert marker in html, f'Missing OpenGraph metadata marker: {marker}'
"
echo -e "   ${GREEN}✅ Core static assets, 1200x630 preview card & OpenGraph tags verified.${NC}"

# Gate 2: Catalog Completeness & Manifest Integrity
echo -e "${CYAN}→ 2. Auditing Catalog Completeness & Search Index...${NC}"
python3 -c "
import json
with open('${SITE_DIR}/catalog/manifest.json') as f:
    data = json.load(f)
sessions = data.get('sessions', [])
topics = data.get('topics', [])
assert len(sessions) >= 1, f'Expected >= 1 compendium/session chapters, found {len(sessions)}'
assert len(topics) >= 1, f'Expected >= 1 indexed deep-dive modules, found {len(topics)}'
print(f'   ✅ Validated {len(sessions)} compendium/session chapters and {len(topics)} indexed modules.')
"

# Gate 3: Mermaid Node Label Escaping
echo -e "${CYAN}→ 3. Auditing Mermaid label escaping invariants (< and > inside node labels)...${NC}"
UNESCAPED_LT=$(sed -n '/<pre class="mermaid">/,/<\/pre>/p' "${SITE_DIR}/index.html" | grep -n '\[.*<[0-9].*\]' || true)
if [ -n "${UNESCAPED_LT}" ]; then
  echo -e "${RED}❌ Gate 3 Failed: Detected unescaped '<' inside Mermaid node label in index.html:${NC}"
  echo "${UNESCAPED_LT}"
  exit 1
fi
echo -e "   ${GREEN}✅ Mermaid node labels are cleanly escaped.${NC}"

# Gate 4: CSS SVG Sizing Invariants
echo -e "${CYAN}→ 4. Auditing SVG sizing invariants in style.css...${NC}"
if grep -E '\.mermaid svg.*width:\s*auto\s*!important' "${SITE_DIR}/style.css" > /dev/null; then
  echo -e "${RED}❌ Gate 4 Failed: Fatal CSS anti-pattern 'width: auto !important' found on .mermaid svg.${NC}"
  exit 1
fi
echo -e "   ${GREEN}✅ CSS SVG sizing conforms to responsive viewBox standards.${NC}"

# Gate 5: KaTeX Delimiters & Script Presence
echo -e "${CYAN}→ 5. Auditing KaTeX math engine integration...${NC}"
if ! grep -q "katex.min.css" "${SITE_DIR}/index.html"; then
  echo -e "${RED}❌ Gate 5 Failed: KaTeX stylesheet missing in index.html head${NC}"
  exit 1
fi
if ! grep -q "auto-render.min.js" "${SITE_DIR}/index.html"; then
  echo -e "${RED}❌ Gate 5 Failed: KaTeX auto-render script missing in index.html${NC}"
  exit 1
fi
if ! grep -q "renderMathInElement" "${SITE_DIR}/app.js"; then
  echo -e "${RED}❌ Gate 5 Failed: renderMathInElement call missing in app.js${NC}"
  exit 1
fi
echo -e "   ${GREEN}✅ KaTeX mathematical typesetting engine verified.${NC}"

# Gate 6: Single-Stage Editorial Top HUD, Drawer & Anti-Sidebar Invariants
echo -e "${CYAN}→ 6. Auditing Single-Stage Top HUD, Quick-Jump Pills & Disclosure invariants...${NC}"
for req_id in hud-jump-broadcasts hud-jump-sessions hero-family-select overview-toggle-btn floating-back-to-top sec-overview-drawer; do
  if ! grep -q "id=\"${req_id}\"" "${SITE_DIR}/index.html"; then
    echo -e "${RED}❌ Gate 6 Failed: Missing #${req_id} element in index.html${NC}"
    exit 1
  fi
done
for retired_id in main-sidebar sidebar-resizer sidebar-dock-toggle floating-sidebar-toggle mobile-drawer-backdrop; do
  if grep -q "id=\"${retired_id}\"" "${SITE_DIR}/index.html"; then
    echo -e "${RED}❌ Gate 6 Failed: Retired sidebar element #${retired_id} must not exist in index.html${NC}"
    exit 1
  fi
done
for css_sym in .hud-jump-pill .overview-drawer scroll-padding-top scroll-margin-top; do
  if ! grep -q "${css_sym}" "${SITE_DIR}/style.css"; then
    echo -e "${RED}❌ Gate 6 Failed: Missing ${css_sym} rule in style.css${NC}"
    exit 1
  fi
done
for js_sym in initFeedFilters initCollapsibleChapters setPostExpanded HapticAudio; do
  if ! grep -q "${js_sym}" "${SITE_DIR}/app.js"; then
    echo -e "${RED}❌ Gate 6 Failed: Missing ${js_sym} in app.js${NC}"
    exit 1
  fi
done
echo -e "   ${GREEN}✅ Single-stage HUD quick-jumps, collapsible post rows & audio engine verified.${NC}"

# Gate 7: Single-Stage Responsive Viewport & Anti-Clobbering Invariants
echo -e "${CYAN}→ 7. Auditing Single-Stage Mobile Responsiveness & Anti-Clobbering invariants...${NC}"
if ! grep -q 'id="hud-jump-nav"' "${SITE_DIR}/index.html"; then
  echo -e "${RED}❌ Gate 7 Failed: Missing #hud-jump-nav sticky quick-jump bar in index.html${NC}"
  exit 1
fi
if ! grep -q '@media (max-width: 768px)' "${SITE_DIR}/style.css"; then
  echo -e "${RED}❌ Gate 7 Failed: Missing mobile breakpoint '@media (max-width: 768px)' in style.css${NC}"
  exit 1
fi
if ! grep -q 'overflow-x: clip' "${SITE_DIR}/style.css"; then
  echo -e "${RED}❌ Gate 7 Failed: Missing sticky-safe 'overflow-x: clip' in style.css${NC}"
  exit 1
fi
echo -e "   ${GREEN}✅ Single-stage mobile responsiveness & sticky-safe anti-clobbering rules verified.${NC}"

# Gate 8: Table & Touch Containment Invariants
echo -e "${CYAN}→ 8. Auditing Table & Touch Containment invariants...${NC}"
if ! grep -q 'class="table-wrapper"' "${SITE_DIR}/index.html"; then
  echo -e "${RED}❌ Gate 8 Failed: Missing .table-wrapper elements in index.html${NC}"
  exit 1
fi
if ! grep -q 'min-width' "${SITE_DIR}/style.css"; then
  echo -e "${RED}❌ Gate 8 Failed: Missing table min-width rule in style.css${NC}"
  exit 1
fi
echo -e "   ${GREEN}✅ Table touch scrolling and min-width containment verified.${NC}"

# Gate 9: Relative Path & Subpath Invariants (/re-Invent/)
echo -e "${CYAN}→ 9. Auditing Relative Path invariants (GitHub Pages /re-Invent/ compliance)...${NC}"
BAD_PATHS=$(grep -E '(href|src)="/(style|app|assets|catalog)' "${SITE_DIR}/index.html" || true)
if [ -n "${BAD_PATHS}" ]; then
  echo -e "${RED}❌ Gate 9 Failed: Found root-relative paths in index.html that will break on /re-Invent/:${NC}"
  echo "${BAD_PATHS}"
  exit 1
fi
echo -e "   ${GREEN}✅ All stylesheet, script, and catalog links use relative addressing (./).${NC}"

# Gate 10: Static Bundle Size & Integrity
echo -e "${CYAN}→ 10. Auditing Static Bundle Size & Distribution Integrity...${NC}"
BUNDLE_SIZE_MB=$(du -sm "${SITE_DIR}" | cut -f1)
if [ "${BUNDLE_SIZE_MB}" -gt 25 ]; then
  echo -e "${RED}❌ Gate 10 Failed: Bundle size (${BUNDLE_SIZE_MB}MB) exceeds 25MB threshold.${NC}"
  exit 1
fi
echo -e "   ${GREEN}✅ Bundle footprint is optimal (${BUNDLE_SIZE_MB}MB < 25MB).${NC}"

# Gate 11: Mermaid Diagram ID Uniqueness & Pipeline Isolation
echo -e "${CYAN}→ 11. Auditing Mermaid Diagram ID Uniqueness, Isolation & Zero Nav Clutter...${NC}"
python3 -c "
import re
with open('${SITE_DIR}/index.html') as f:
    content = f.read()

diagram_ids = re.findall(r'<pre class=\"mermaid\" id=\"([^\"]+)\">', content)
assert len(diagram_ids) >= 2, f'Expected >= 2 mermaid diagrams, found {len(diagram_ids)}'
assert len(diagram_ids) == len(set(diagram_ids)), f'Duplicate diagram IDs detected! {len(diagram_ids)} total vs {len(set(diagram_ids))} unique'

assert '🧭 Navigation' not in content, 'Legacy navigation header found in index.html'

with open('${SITE_DIR}/app.js') as f:
    js = f.read()
assert 'heroMermaid' in js, 'Missing eager heroMermaid render in app.js'
assert 'isProgrammaticScroll' in js, 'Missing isProgrammaticScroll lock in app.js'
print(f'   ✅ Validated {len(diagram_ids)} isolated Mermaid diagrams with 100% unique IDs & zero legacy nav clutter.')
"
echo -e "   ${GREEN}✅ Diagram containment and clean footer navigation verified.${NC}"

# Gate 12: Unicode Monospace Box-Drawing Table & Card Alignment
echo -e "${CYAN}→ 12. Auditing Unicode Box-Drawing Alignment Invariants...${NC}"
python3 "${SCRIPT_DIR}/audit_ascii_boxes.py" --check
echo -e "   ${GREEN}✅ 100% of ASCII and Unicode box-drawing tables and cards are aligned.${NC}"

# Gate 13: Collapsible Details, Nested Accordions & Zero Raw HTML Block Escaping
echo -e "${CYAN}→ 13. Auditing Collapsible Details & Zero Raw HTML Block Escaping...${NC}"
python3 "${SCRIPT_DIR}/audit_collapsible_elements.py"
echo -e "   ${GREEN}✅ 100% of collapsible details and nested accordions verified.${NC}"

# Gate 14: Monospace Semantic Badging & ASCII Tree Geometric Alignment
echo -e "${CYAN}→ 14. Auditing Monospace Semantic Badging & ASCII Tree Alignment...${NC}"
python3 "${SCRIPT_DIR}/audit_monospace_badging_and_trees.py"
echo -e "   ${GREEN}✅ 100% semantic badges valid & all tree roots geometrically centered.${NC}"

# Gate 15: Universal Hyperlink Integrity & Local Path Prevention
echo -e "${CYAN}→ 15. Auditing Hyperlink Integrity & Local Path Prevention...${NC}"
python3 "${SCRIPT_DIR}/audit_links_and_anchors.py"
echo -e "   ${GREEN}✅ 100% hyperlink integrity & zero local path leaks verified.${NC}"

# Gate 16: Dynamic Adaptive Content Zoom & Stage Width Engine
echo -e "${CYAN}→ 16. Auditing Dynamic Adaptive Zoom & Stage Width Engine...${NC}"
python3 "${SCRIPT_DIR}/audit_dynamic_zoom_engine.py"
echo -e "   ${GREEN}✅ 100% dynamic zoom synthesis & clearance invariants verified.${NC}"

# Gate 17: Launch Broadcast <-> Session Funnel & Agent Context Capsule Safety
echo -e "${CYAN}→ 17. Auditing Broadcast Funnel & Agent Context Packs...${NC}"
python3 "${SCRIPT_DIR}/audit_broadcast_funnel.py"
echo -e "   ${GREEN}✅ 100% Launch <-> Session bidirectional links & Agent Context packs verified.${NC}"

# Gate 18: Temporal Year Clustering, Density Controls & Zero-Internal-Leak Gate
echo -e "${CYAN}→ 18. Auditing Year Clustering & Zero-Internal-Leak Compliance...${NC}"
python3 "${SCRIPT_DIR}/audit_year_clustering.py"
echo -e "   ${GREEN}✅ 100% Year Switcher, Density controls & clean external isolation verified.${NC}"

echo ""
echo "╔══════════════════════════════════════════════════════════════════╗"
echo -e "║  ${GREEN}🎉 ALL 18 QUALITY GATES PASSED DETERMINISTICALLY!              ${NC}║"
echo "╚══════════════════════════════════════════════════════════════════╝"
