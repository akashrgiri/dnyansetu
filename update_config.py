
import os
import re

target_dir = r"c:\Users\akash.giri\.gemini\antigravity\scratch\mit_wpu_header"

def update_config(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check if uni-maroon exists
    if "'uni-maroon'" in content:
        print(f"Skipping {os.path.basename(file_path)}: uni-maroon already exists")
        return

    # Add uni-maroon after uni-red
    # Pattern: 'uni-red': '...',
    pattern = r"('uni-red':\s*'#[a-fA-F0-9]+',)"
    replacement = r"\1\n                        'uni-maroon': '#9b302e',"
    
    new_content = re.sub(pattern, replacement, content)
    
    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {os.path.basename(file_path)}")
    else:
        print(f"Could not update {os.path.basename(file_path)}")

files = [os.path.join(target_dir, f) for f in os.listdir(target_dir) if f.endswith('.html')]

for f in files:
    update_config(f)
