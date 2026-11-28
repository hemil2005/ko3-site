#!/usr/bin/env python3
"""Point the landing page at the latest stable KO3 release.

The page has no build step. This script runs in the Pages workflow before the
artifact is uploaded, reads the release manifest and rewrites the three places
that name a release: the masthead, the two download bars and the install step.
A failed fetch leaves the committed values alone, so a GitHub outage cannot
break a deploy.
"""

import json
import re
import sys
import urllib.request

MANIFEST = "https://github.com/hemil2005/KO3/releases/latest/download/manifest.json"
PAGE = "index.html"
TIMEOUT = 20
USER_AGENT = "ko3-site-release-sync"


def request(url, method="GET", headers=None):
    merged = {"User-Agent": USER_AGENT, "Accept": "application/json"}
    merged.update(headers or {})
    req = urllib.request.Request(url, method=method, headers=merged)
    return urllib.request.urlopen(req, timeout=TIMEOUT)


def zip_size(url):
    """Content-Length of the release zip, following GitHub's redirect."""
    try:
        with request(url, method="HEAD") as response:
            length = response.headers.get("Content-Length")
            if length:
                return int(length)
    except Exception as error:
        print("size: HEAD failed (%s), trying a ranged GET" % error)

    with request(url, headers={"Range": "bytes=0-0"}) as response:
        content_range = response.headers.get("Content-Range") or ""
        match = re.search(r"/(\d+)$", content_range)
        if match:
            return int(match.group(1))
        length = response.headers.get("Content-Length")
        if length and length != "1":
            return int(length)
    raise ValueError("the release asset reported no size")


def main():
    try:
        with request(MANIFEST) as response:
            manifest = json.load(response)
        version = str(manifest["version"]).strip()
        if not re.fullmatch(r"\d+\.\d+\.\d+", version):
            raise ValueError("unexpected version %r" % version)
        size = zip_size(manifest["zip_url"])
    except Exception as error:
        print("release sync skipped: %s. Keeping the committed values." % error)
        return 0

    with open(PAGE, "rb") as page:
        original = page.read().decode("utf-8")

    updated = re.sub(r"\bv\d+\.\d+\.\d+\b", "v" + version, original)
    updated = re.sub(r"ao3\.koplugin-\d+\.\d+\.\d+\.zip",
                     "ao3.koplugin-%s.zip" % version, updated)
    megabytes = "%.1f MB" % (size / 1_000_000)
    updated = re.sub(r"\b\d+\.\d+ MB\b", megabytes, updated)

    if updated == original:
        print("release %s (%s): already current" % (version, megabytes))
        return 0

    with open(PAGE, "wb") as page:
        page.write(updated.encode("utf-8"))

    print("release %s (%s): updated %s" % (version, megabytes, PAGE))
    return 0


if __name__ == "__main__":
    sys.exit(main())
