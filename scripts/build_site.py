"""Build the StoryMap, Jupyter Book and JupyterLite as one GitHub Pages site."""

from html import escape
from importlib.metadata import distribution
import json
from pathlib import Path
import shutil
import subprocess
from uuid import uuid4

from jupyter_core.paths import jupyter_path


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "_site"
BUILD = ROOT / "_build"

# Publish the teaching files covered by the source records in REUSE.md.
DATA_FILES = ("data/us_polio_cases.csv", "data/us_state_polio_cases.csv", "data/README.md")
RIGHTS_FILES = ("LICENSE", "REUSE.md", "LICENSES/CC0-1.0.txt", "cartography/README.md")
ASSET_FILES = (
    "assets/polio-atlas-cover.jpg", "assets/polio-timeline-splash.svg", "assets/tour-basemap.webp",
    "assets/tour/README.md", "assets/tour/underwood-1789.jpg", "assets/tour/heine-1856.jpg",
    "assets/tour/new-york-1916.png", "assets/tour/salk-vial.jpg",
)


def copy_files(paths, destination):
    for path in paths:
        target = destination / path
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / path, target)


def include_book_notices(book):
    """Keep the builders' license files with the browser assets they distribute."""
    notices = book / "_static/licenses"
    browser = notices / "browser"
    shutil.copytree(ROOT / "LICENSES/book", browser)
    groups = [("Browser components", sorted(browser.iterdir()))]
    for name in ("jupyter-book", "sphinx", "sphinx-book-theme", "pydata-sphinx-theme",
                 "sphinx-copybutton", "sphinx-design", "sphinx-thebe", "sphinx-togglebutton", "myst-nb"):
        package = distribution(name)
        copied = []
        for path in package.files or ():
            if "license" in path.name.lower() or path.name.upper().startswith("COPYING"):
                target = notices / name / path.name
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(package.locate_file(path), target)
                copied.append(target)
        if not copied:
            raise ValueError(f"Missing upstream notices for {name} {package.version}")
        groups.append((f"{name} {package.version}", copied))
    page = ['<!doctype html><html lang="en"><meta charset="utf-8">',
            '<title>Book software notices</title><main><h1>Book software notices</h1>']
    for label, paths in groups:
        page.append(f"<h2>{escape(label)}</h2><ul>")
        for path in paths:
            relative = path.relative_to(notices).as_posix()
            page.append(f'<li><a href="{escape(relative)}">{escape(path.name)}</a></li>')
        page.append("</ul>")
    page.append("</main></html>")
    (notices / "index.html").write_text("\n".join(page), encoding="utf-8")


def build_lab(project, output):
    files = project / "files"
    notebooks = files / "notebooks"
    notebooks.mkdir(parents=True)
    for source in sorted((ROOT / "book/notebooks").glob("*.ipynb")):
        notebook = json.loads(source.read_text(encoding="utf-8"))
        notebook["metadata"]["kernelspec"] = {
            "display_name": "Python (Pyodide)", "language": "python", "name": "python"
        }
        (notebooks / source.name).write_text(json.dumps(notebook), encoding="utf-8")
    copy_files((*DATA_FILES, *RIGHTS_FILES, "storymap/us-states.geojson"), files)

    # Include only the Python kernel, even if the host has unrelated lab extensions.
    extensions = jupyter_path("labextensions", "@jupyterlite", "pyodide-kernel-extension")
    kernel = next(Path(p) for p in extensions if (Path(p) / "package.json").is_file())
    config = {"LiteBuildConfig": {"federated_extensions": [str(kernel)]}}
    (project / "jupyter_lite_config.json").write_text(json.dumps(config), encoding="utf-8")
    subprocess.run([
        "jupyter", "lite", "build", "--lite-dir", str(project), "--output-dir", str(output),
        "--apps", "lab", "--ignore-sys-prefix", "--no-sourcemaps",
        "--disable-addons", "jupyterlite-xeus",
    ], cwd=project, check=True)


def main():
    BUILD.mkdir(exist_ok=True)
    work = BUILD / f"run-{uuid4().hex[:12]}"
    work.mkdir()
    try:
        site = work / "site"
        site.mkdir()
        subprocess.run([
            "jupyter-book", "build", "book", "-W", "--path-output", str(work),
        ], cwd=ROOT, check=True)
        (work / "_build/html").rename(site / "book")
        include_book_notices(site / "book")
        build_lab(work / "lite", site / "lite")
        shutil.copytree(ROOT / "storymap", site / "storymap")
        copy_files((*DATA_FILES, *RIGHTS_FILES, *ASSET_FILES, "REFERENCES.md"), site)
        (site / ".nojekyll").touch()
        (site / "index.html").write_text(
            '<!doctype html><html lang="en"><meta charset="utf-8">'
            '<title>Polio in place and time</title>'
            '<meta http-equiv="refresh" content="0; url=storymap/">'
            '<a href="storymap/">Open the polio StoryMap</a></html>\n', encoding="utf-8"
        )
        if OUTPUT.exists():
            if OUTPUT.is_symlink() or not (OUTPUT / ".nojekyll").is_file():
                raise RuntimeError(f"Expected a previous site build at {OUTPUT}")
            shutil.rmtree(OUTPUT)
        site.rename(OUTPUT)
    finally:
        shutil.rmtree(work)
    print(f"Site built in {OUTPUT}")


if __name__ == "__main__":
    main()
