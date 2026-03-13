
import os
import re

target_dir = r"c:\Users\akash.giri\.gemini\antigravity\scratch\mit_wpu_header"

# Regex for the search bar div
# It starts with <!-- Search Bar --> and ends with the closing div of .search-container
# The structure in index.html and others was:
# <!-- Search Bar -->
# <div class="relative hidden md:block ml-auto search-container">
# ...
# </div>

# We need to be careful to match the specific block.
# Since I added it, I know the exact structure.
# I'll use a pattern that matches the comment and the div.

search_bar_pattern = re.compile(
    r'\s*<!-- Search Bar -->\s*<div class="relative hidden md:block ml-auto search-container">.*?</div>\s*</div>', 
    re.DOTALL
)

# Actually, the div closes with </div>. But regex matching nested divs is hard.
# However, the search container is relatively distinct.
# Let's try to identify it by the specific class and remove it.

# Better approach: Read the file, identify the lines.
# The block is:
#             <!-- Search Bar -->
#             <div class="relative hidden md:block ml-auto search-container">
#                 <input type="text" 
#                        id="searchInput"
#                        placeholder="Search programs..." 
#                        class="pl-4 pr-10 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-warm-gold focus:ring-1 focus:ring-warm-gold/20 transition-all w-64 text-sm font-sans placeholder-gray-400 shadow-sm">
#                 <div class="absolute right-3 top-1/2 transform -translate-y-1/2 text-uni-red pointer-events-none">
#                     <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
#                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
#                     </svg>
#                 </div>
#                 <!-- Dropdown Results -->
#                 <div id="searchResults" class="absolute top-full right-0 w-80 mt-2 bg-white rounded-xl shadow-glass border border-white/50 hidden z-50 overflow-hidden max-h-96 overflow-y-auto">
#                     <!-- Results injected here -->
#                 </div>
#             </div>

def remove_search_bar(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content

    # 1. Remove the Script Tag
    # <script src="search.js"></script>
    content = re.sub(r'\s*<script src="search.js"></script>', '', content)

    # 2. Remove the HTML Block
    # We will try a robust replacement using the comment as anchor
    # and assuming the indentation structure or just matching the known inner content
    
    # Let's match from <!-- Search Bar --> until the next comment or known tag?
    # Or just construct the regex carefully.
    
    # Matches <!-- Search Bar --> followed by <div class="... search-container"> ... </div>
    # and we know it ends before <!-- Mobile Menu Button --> usually?
    # Or simplified: use a greedy match if we can delimit it.
    
    # Since I inserted it, I know it looks like:
    #             <!-- Search Bar -->
    #             <div class="relative hidden md:block ml-auto search-container">
    # ... (content) ...
    #             </div>
    
    # Let's try to remove it by finding the start and handling the closing div manually or via regex if simple.
    # It contains nested divs (searchResults).
    
    pattern = r'\s*<!-- Search Bar -->\s*<div class="relative hidden md:block ml-auto search-container">.*?<!-- Dropdown Results -->.*?<!-- Results injected here -->\s*</div>\s*</div>'
    # The last </div> matches #searchResults closing, then search-container closing.
    
    content = re.sub(pattern, '', content, flags=re.DOTALL)
    
    if content != original_content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Removed search bar from {os.path.basename(file_path)}")
    else:
        print(f"No search bar found in {os.path.basename(file_path)}")

files = [os.path.join(target_dir, f) for f in os.listdir(target_dir) if f.endswith('.html')]

for f in files:
    remove_search_bar(f)
