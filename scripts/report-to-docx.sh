#!/usr/bin/env bash
# Convert a Markdown report into a Word file for SharePoint. Usage: scripts/report-to-docx.sh docs/reports/weekly/2026/2026-12-07-weekly-kpi.md [out-dir]
set -euo pipefail
in="$1"; out_dir="${2:-/tmp}"
out="$out_dir/$(basename "${in%.md}").docx"
pandoc "$in" -f gfm -t docx -o "$out" --metadata title="Osmossi – $(basename "${in%.md}")"
echo "$out"
