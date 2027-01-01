"""Run Python examples through the same isolated host as the application."""
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parent
result = subprocess.run(["node", str(root / "verify.mjs"), *sys.argv[1:]], cwd=root, check=False)
sys.exit(result.returncode)
