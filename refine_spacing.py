
import os
import re

target_dir = r"c:\Users\akash.giri\.gemini\antigravity\scratch\mit_wpu_header"

def process_file(file_path):
    print(f"Processing {os.path.basename(file_path)}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Target line segment:
    # <div class="container mx-auto px-6 py-4 flex items-center justify-between">
    
    # We want to add md:justify-start md:gap-12
    # New: <div class="container mx-auto px-6 py-4 flex items-center justify-between md:justify-start md:gap-12">
    
    # Regex to find the container div. 
    # capturing the class attribute to be safe.
    pattern = r'(<div class="container mx-auto px-6 py-4 flex items-center justify-between")'
    
    # Check if already applied to avoid duplication
    if "md:justify-start" in content:
        print(f"  Already updated: {os.path.basename(file_path)}")
        return

    replacement = r'\1 md:justify-start md:gap-12"'
    
    # The regex matches the quote at the end of class string in the pattern above? 
    # wait, my pattern above includes the closing quote " ? Yes.
    # So \1 will match everything up to the quote.
    # Ah, justify-between" -> justify-between md:justify-start md:gap-12"
    
    # Let's be precise.
    # Pattern: class="container mx-auto px-6 py-4 flex items-center justify-between"
    
    old_class = 'class="container mx-auto px-6 py-4 flex items-center justify-between"'
    new_class = 'class="container mx-auto px-6 py-4 flex items-center justify-between md:justify-start md:gap-12"'
    
    if old_class in content:
        new_content = content.replace(old_class, new_class)
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"  Updated {os.path.basename(file_path)}")
    else:
        print(f"  Target string not found in {os.path.basename(file_path)}")

# Get all HTML files
files = [os.path.join(target_dir, f) for f in os.listdir(target_dir) if f.endswith('.html')]

for f in files:
    process_file(f)
