
import os
import re

target_dir = r"c:\Users\akash.giri\.gemini\antigravity\scratch\mit_wpu_header"

def remove_script(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Regex to match the block
    # It starts with // 3. Auto-Expand... and ends with the closing });
    
    # Pattern:
    # \s*// 3\. Auto-Expand Syllabus Accordion.*?\}\);\n
    
    pattern = re.compile(r'\s*// 3\. Auto-Expand Syllabus Accordion.*?\n\s*\}\);\n', re.DOTALL)
    
    if pattern.search(content):
        new_content = pattern.sub('', content)
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Removed auto-expand script from {os.path.basename(file_path)}")
    else:
        # print(f"Script not found in {os.path.basename(file_path)}")
        pass

files = [os.path.join(target_dir, f) for f in os.listdir(target_dir) if f.endswith('.html')]

for f in files:
    remove_script(f)
