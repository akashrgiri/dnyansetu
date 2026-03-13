
import os
import re

target_dir = r"c:\Users\akash.giri\.gemini\antigravity\scratch\mit_wpu_header"

def process_file(file_path):
    print(f"Processing {os.path.basename(file_path)}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Extract Nav
    # Look for the nav block
    nav_match = re.search(r'(<nav[^>]*>.*?</nav>)', content, re.DOTALL)
    if not nav_match:
        print(f"  No nav found in {os.path.basename(file_path)}")
        return

    nav_content = nav_match.group(1)
    
    # 2. Modify Nav Class
    # Change justify-center space-x-12 to space-x-8 and add margin-right
    # Also ensure hidden md:flex is preserved
    if 'justify-center' in nav_content:
        new_nav_content = nav_content.replace('justify-center space-x-12 py-3', 'space-x-8 mr-6')
    else:
        # Fallback if classes are slightly different or already modified
        new_nav_content = re.sub(r'class="[^"]+"', 'class="hidden md:flex items-center space-x-8 mr-6"', nav_content, count=1)

    # 3. Remove Bottom Row
    # Find start of bottom row
    start_marker = '<!-- Bottom Row: Navigation -->'
    end_marker = '</header>'
    
    start_idx = content.find(start_marker)
    end_idx = content.find(end_marker)
    
    if start_idx == -1 or end_idx == -1:
        print(f"  Bottom row markers not found in {os.path.basename(file_path)}")
        # Try finding the border-t div if comment is missing
        start_marker = '<div class="border-t border-gray-100">'
        start_idx = content.find(start_marker)
        if start_idx == -1:
             return

    # Remove everything from start_marker to end_marker (exclusive of end_marker)
    # Be careful not to remove </header>
    # We want to replace [start_idx : end_idx] with empty string or newline
    
    # Check if insertion point is BEFORE the removal point (it should be)
    insert_marker = '<!-- Mobile Menu Button -->'
    insert_idx = content.find(insert_marker)
    
    if insert_idx > start_idx:
        print(f"  Warning: Mobile Menu Button appears after Bottom Row in {os.path.basename(file_path)}?")
        
    # Construct new content
    # Part 1: Before insertion point
    part1 = content[:insert_idx]
    
    # Part 2: Insertion (The new nav)
    insertion = new_nav_content + '\n\n            '
    
    # Part 3: From insertion point to start of bottom row
    part3 = content[insert_idx:start_idx]
    
    # Part 4: From end of bottom row (end_marker) to end of file
    part4 = content[end_idx:]
    
    final_content = part1 + insertion + part3 + part4
    
    # Write back
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(final_content)
    print(f"  Updated {os.path.basename(file_path)}")

files = [os.path.join(target_dir, f) for f in os.listdir(target_dir) if f.endswith('.html')]

for f in files:
    process_file(f)
