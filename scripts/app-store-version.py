"""Print the version currently available for RunToMax in the US App Store."""
import json
import re
import subprocess
import sys

APP_ID = 6767669260
BUNDLE_ID = "com.runtomax.app"


def release_version(listing):
    for app in listing["results"]:
        if (app.get("trackId") == APP_ID and app.get("bundleId") == BUNDLE_ID
                and app.get("kind") == "software"):
            version = app.get("version")
            if isinstance(version, str) and re.fullmatch(r"[0-9]+(?:\.[0-9]+){0,2}", version):
                return version
    raise ValueError("No valid RunToMax release in the US App Store lookup")


if __name__ == "__main__":
    try:
        response = subprocess.check_output([
            "curl", "--fail", "--silent", "--show-error", "--location",
            "--max-time", "20", "--retry", "3",
            f"https://itunes.apple.com/lookup?id={APP_ID}&country=us",
        ])
        print(release_version(json.loads(response)))
    except (ValueError, KeyError, TypeError, subprocess.CalledProcessError) as error:
        sys.exit(f"App Store version lookup failed: {error}")
