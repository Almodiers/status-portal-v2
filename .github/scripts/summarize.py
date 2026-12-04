"""Writes a readable table of findings to the GitHub Actions job summary.

Usage: python3 summarize.py <semgrep|gitleaks|npm-audit> <report.json>
"""
import json
import os
import sys

tool, report_path = sys.argv[1], sys.argv[2]
summary_path = os.environ.get("GITHUB_STEP_SUMMARY", "/dev/stdout")

try:
    with open(report_path) as f:
        data = json.load(f)
except (OSError, json.JSONDecodeError):
    data = None

lines = []

if tool == "semgrep":
    results = (data or {}).get("results", [])
    lines.append(f"## SAST, Semgrep: {len(results)} finding(s)\n")
    if results:
        lines.append("| # | Rule | File | Line | CWE |")
        lines.append("|---|---|---|---|---|")
        for i, r in enumerate(results, 1):
            cwe = r["extra"].get("metadata", {}).get("cwe", "")
            rule = r["check_id"].split(".")[-1]
            lines.append(f"| {i} | `{rule}` | `{r['path']}` | {r['start']['line']} | {cwe} |")

elif tool == "gitleaks":
    results = data or []
    lines.append(f"## Secret scanning, gitleaks: {len(results)} finding(s)\n")
    if results:
        lines.append("| # | Rule | File | Line |")
        lines.append("|---|---|---|---|")
        for i, r in enumerate(results, 1):
            lines.append(f"| {i} | `{r['RuleID']}` | `{r['File']}` | {r['StartLine']} |")

elif tool == "npm-audit":
    vulns = (data or {}).get("vulnerabilities", {})
    lines.append(f"## Dependency scanning, npm audit: {len(vulns)} vulnerable package(s)\n")
    if vulns:
        lines.append("| # | Package | Severity | Vulnerable versions | Fix available |")
        lines.append("|---|---|---|---|---|")
        for i, (name, v) in enumerate(sorted(vulns.items()), 1):
            fix = v.get("fixAvailable")
            if isinstance(fix, dict):
                fix = f"{fix.get('name')}@{fix.get('version')}"
            lines.append(f"| {i} | `{name}` | {v.get('severity')} | `{v.get('range')}` | {fix} |")

if len(lines) == 1:
    lines.append("No findings. This stage passed.")

with open(summary_path, "a") as f:
    f.write("\n".join(lines) + "\n")
