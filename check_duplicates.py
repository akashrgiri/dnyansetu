
import re
from collections import Counter

file_path = r"c:\Users\akash.giri\.gemini\antigravity\scratch\mit_wpu_header\bba.html"

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

ids = re.findall(r'id="([^"]+)"', content)
counts = Counter(ids)

duplicates = {k: v for k, v in counts.items() if v > 1}

if duplicates:
    print("Duplicate IDs found:")
    for k, v in duplicates.items():
        print(f"  {k}: {v} times")
else:
    print("No duplicate IDs found.")
