
import os
import re

target_dir = r"c:\Users\akash.giri\.gemini\antigravity\scratch\mit_wpu_header"

script_tag = '<script src="search.js"></script>'

def inject_script(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check if script already exists
    if script_tag in content:
        print(f"Skipping {os.path.basename(file_path)}: Script tag already exists")
        return

    # Find closing body tag
    # Use re.IGNORECASE just in case
    # Replace </body> with <script src="search.js"></script></body>
    
    # Using simple replace for robustness if regex fails or is complex
    if '</body>' in content:
        new_content = content.replace('</body>', f'{script_tag}\n</body>')
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Injected script into {os.path.basename(file_path)}")
    else:
        print(f"Could not find </body> in {os.path.basename(file_path)}")

files = [os.path.join(target_dir, f) for f in os.listdir(target_dir) if f.endswith('.html')]

for f in files:
    inject_script(f)
