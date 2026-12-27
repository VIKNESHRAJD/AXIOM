from pathlib import Path
import tempfile
root = Path(__file__).resolve().parents[1]
copy = Path(tempfile.mkdtemp()) / "axiom-check.html"
copy.write_text((root / "index.html").read_text(encoding="utf8").replace("</body>", "<script>" + (root / "tests/nexus-browser.js").read_text(encoding="utf8") + "</script></body>"), encoding="utf8")
print(copy.as_uri())
