"""Rebuild the historical WHO/Our World in Data teaching extract with Python 3."""

import argparse
import csv
import hashlib
import io
from pathlib import Path
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
SOURCE = (
    "https://ourworldindata.org/grapher/the-number-of-reported-paralytic-polio-cases.csv"
    "?v=1&csvType=full&useColumnShortNames=false"
)
SOURCE_SHA256 = "76a2f647f5b772c3fdbf5ae64bcdc1a9f09d0f8d53599c3fc08b6869d5e621f6"
CONTINENTS = {"OWID_AFR", "OWID_ASI", "OWID_EUR", "OWID_NAM", "OWID_OCE", "OWID_SAM"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, help="Use a saved copy of the source CSV.")
    args = parser.parse_args()
    if args.input:
        source = args.input.read_bytes()
    else:
        request = Request(SOURCE, headers={"User-Agent": "Polio StoryMaps educational archive/1.0"})
        with urlopen(request, timeout=60) as response:
            source = response.read()
    if hashlib.sha256(source).hexdigest() != SOURCE_SHA256:
        raise SystemExit("Source changed. Review its series, license and coverage before updating this snapshot.")

    rows = []
    for row in csv.DictReader(io.StringIO(source.decode("utf-8-sig"))):
        if row["Code"] not in CONTINENTS:
            rows.append((row["Code"], row["Entity"], int(row["Year"]), int(row["Total polio cases"])))

    output = io.StringIO(newline="")
    writer = csv.writer(output, lineterminator="\n")
    writer.writerow(("iso3", "country", "year", "cases"))
    writer.writerows(rows)
    (ROOT / "data" / "polio_cases.csv").write_bytes(output.getvalue().encode("utf-8"))


if __name__ == "__main__":
    main()
