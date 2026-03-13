
import os
import re

target_dir = r"c:\Users\akash.giri\.gemini\antigravity\scratch\mit_wpu_header"

# Enhanced Visibility & Responsive Search Bar HTML
# - bg-gray-100/50 instead of bg-white/10 for contrast against white header
# - border-gray-200 for definition
# - responsive width: w-[150px] on mobile, w-[200px] on desktop
# - focus-within: bg-white for clear active state
search_html = """
                <!-- Global Search Bar -->
                <div class="relative search-container group ml-4 md:ml-6 z-50">
                    <div class="flex items-center bg-gray-100/80 backdrop-blur-sm border border-gray-200 rounded-xl px-3 py-2 transition-all duration-300 w-[150px] md:w-[200px] focus-within:w-[180px] md:focus-within:w-[300px] focus-within:bg-white focus-within:shadow-xl focus-within:border-warm-gold/60">
                        <svg class="w-4 h-4 text-gray-500 group-focus-within:text-uni-maroon transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        <input type="text" id="searchInput" placeholder="Search..." class="bg-transparent border-none outline-none text-sm ml-2 w-full text-gray-700 placeholder-gray-400 font-medium caret-uni-maroon focus:ring-0">
                        <button id="searchClear" class="hidden text-gray-400 hover:text-uni-red transition-colors">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                    
                    <!-- Results Dropdown -->
                    <div id="searchResults" class="absolute top-full right-0 mt-3 w-[300px] md:w-[360px] bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-white/40 overflow-hidden hidden transform origin-top-right transition-all duration-200 z-50 max-h-[60vh] overflow-y-auto ring-1 ring-black/5">
                        <!-- Results injected by JS -->
                    </div>
                </div>
"""

def inject_search(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Remove existing search bar if present
    # We look for the block starting with <!-- Global Search Bar -->
    # and ending before the Mobile Menu Button or a reasonable closing div
    
    if '<!-- Global Search Bar -->' in content:
        # Regex to match the block until the next comment or significant tag
        # The previous block ended with </div>\n\n<!-- Mobile Menu Button --> roughly
        
        # Robust removal: Match from <!-- Global Search Bar --> to <!-- Mobile Menu Button -->
        # But wait, we want to KEEP <!-- Mobile Menu Button -->
        
        pattern = r'<!-- Global Search Bar -->.*?<!-- Mobile Menu Button -->'
        match = re.search(pattern, content, re.DOTALL)
        
        if match:
            # We found the block relative to the Mobile Button.
            # We replace the *entire* match with New Search HTML + Mobile Button marker
            # This ensures we wipe out the old search block completely
            
            replacement = f"{search_html}\n\n<!-- Mobile Menu Button -->"
            new_content = content.replace(match.group(0), replacement)
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated search bar in {os.path.basename(file_path)}")
            return

    # 2. If not found (or regex failed), try standard injection
    target_marker = '<!-- Mobile Menu Button -->'
    if target_marker in content and '<!-- Global Search Bar -->' not in content:
        replacement = f"{search_html}\n{target_marker}"
        new_content = content.replace(target_marker, replacement)
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Injected search bar into {os.path.basename(file_path)}")
    else:
        print(f"Skipping {os.path.basename(file_path)}: Search marker not found or replacement failed")

files = [os.path.join(target_dir, f) for f in os.listdir(target_dir) if f.endswith('.html')]

for f in files:
    inject_search(f)
