# Run "python build.py" after editing any .html file in components/ or pages/.
# CSS and JS changes show up on refresh without building.
import re, pathlib
root = pathlib.Path(__file__).parent
for page in (root / "pages").glob("*.html"):
    html = re.sub(r"<!-- @([\w-]+) -->",
                  lambda m: (root / "components" / m[1] / (m[1] + ".html")).read_text(encoding="utf-8").strip(),
                  page.read_text(encoding="utf-8"))
    (root / page.name).write_text(html, encoding="utf-8")
    print("built", page.name)
