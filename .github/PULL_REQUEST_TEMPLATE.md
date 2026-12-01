## Pull Request Summary

_Describe what this PR adds or modifies (e.g., new curated re:Invent session, architecture diagram fix, portal enhancement)._

### Reference

- **Session / Year**: `2026/...` or `00 - Compendium/...`
- **Spec / Issue**: `specs/SPEC-001-reinvent-living-docs-portal.md` or `#<issue>`

### Type of Change

- [ ] ☁️ New curated re:Invent session / deep dive
- [ ] ✨ Portal UI/UX or compiler enhancement
- [ ] 🐛 Bug fix (rendering, links, zoom, or script)
- [ ] 📚 Compendium / documentation update
- [ ] 🔒 Security / workflow / governance hardening
- [ ] 🔧 CI / tooling maintenance

### Security & Hygiene Checklist (Mandatory)

- [ ] **Zero raw screenshots or binaries**: Confirmed no `.png`, `.jpg`, `.mp4`, or `Screenshot*` files are tracked
- [ ] **Zero secrets or PII**: No AWS account IDs (other than `111122223333`), IAM keys, tokens, or internal URLs
- [ ] **No local filesystem paths**: Zero local filesystem URIs or home-directory paths in Markdown or compiled HTML
- [ ] **16-Gate Suite passes**: `make ci` completed with exit code `0`
- [ ] **Conventional Commit PR title**: Follows `type(scope): description`

### Verification Output

```bash
make ci
```
