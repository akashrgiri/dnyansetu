
import os

target_dir = r"c:\Users\akash.giri\.gemini\antigravity\scratch\mit_wpu_header"

search_bar_html = """
            <!-- Search Bar -->
            <div class="relative hidden md:block ml-auto search-container">
                <input type="text" 
                       id="searchInput"
                       placeholder="Search programs..." 
                       class="pl-4 pr-10 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-warm-gold focus:ring-1 focus:ring-warm-gold/20 transition-all w-64 text-sm font-sans placeholder-gray-400 shadow-sm">
                <div class="absolute right-3 top-1/2 transform -translate-y-1/2 text-uni-red pointer-events-none">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                </div>
                <!-- Dropdown Results -->
                <div id="searchResults" class="absolute top-full right-0 w-80 mt-2 bg-white rounded-xl shadow-glass border border-white/50 hidden z-50 overflow-hidden max-h-96 overflow-y-auto">
                    <!-- Results injected here -->
                </div>
            </div>
"""

script_tag = '    <script src="search.js"></script>\n'

def process_file(file_path):
    print(f"Processing {os.path.basename(file_path)}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    if 'id="searchInput"' in content:
        print(f"  Search bar already present in {os.path.basename(file_path)}")
    else:
        # Insert Search Bar before Mobile Menu Button
        insert_marker = '<!-- Mobile Menu Button -->'
        if insert_marker in content:
            content = content.replace(insert_marker, search_bar_html + '\n            ' + insert_marker)
            print(f"  Inserted search bar in {os.path.basename(file_path)}")
        else:
            print(f"  Mobile Menu Button not found in {os.path.basename(file_path)}")

    if 'src="search.js"' in content:
        print(f"  Script already present in {os.path.basename(file_path)}")
    else:
        # Insert Script tag before body closing
        body_marker = '</body>'
        if body_marker in content:
            content = content.replace(body_marker, script_tag + body_marker)
            print(f"  Inserted script tag in {os.path.basename(file_path)}")
        else:
            print(f"  Body closing tag not found in {os.path.basename(file_path)}")

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)

# Get all HTML files
files = [os.path.join(target_dir, f) for f in os.listdir(target_dir) if f.endswith('.html')]

for f in files:
    process_file(f)
