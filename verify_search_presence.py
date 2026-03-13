
import os

target_dir = r"c:\Users\akash.giri\.gemini\antigravity\scratch\mit_wpu_header"

def verify_file(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    if 'class="relative search-container' not in content:
        print(f"[MISSING] {os.path.basename(file_path)}")
    else:
        # print(f"[OK] {os.path.basename(file_path)}")
        pass

files = [os.path.join(target_dir, f) for f in os.listdir(target_dir) if f.endswith('.html')]

print("Checking for search bar in all HTML files...")
for f in files:
    verify_file(f)
print("Verification complete.")
