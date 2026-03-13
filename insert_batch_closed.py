import os
import re

html_files = [
    "bba.html",
    "bba_ib.html",
    "bba_ba.html",
    "bba_bfi.html",
    "bba_dm.html",
    "bba_geb.html",
    "bba_gmem.html"
]

base_dir = r"z:\dnyansetu\pages"

new_section_html = """        <!-- Batch 2023 - 2027 Batch -->
        <section class="container mx-auto px-6 mb-24 max-w-6xl">
            <!-- Accordion Trigger -->
            <div class="cursor-pointer group mb-6" onclick="toggleAccordion(this)">
                <div class="flex items-center justify-between p-6 bg-white rounded-2xl shadow-card border border-gray-100 hover:border-uni-red/30 transition-all duration-300">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-full bg-uni-red/10 flex items-center justify-center text-uni-red group-hover:bg-uni-red group-hover:text-white transition-colors duration-300">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                            </svg>
                        </div>
                        <div>
                            <h3 class="font-serif text-2xl text-gray-800 font-bold group-hover:text-uni-red transition-colors">
                                2023 - 2027 Batch</h3>
                        </div>
                    </div>
                    <span class="transform transition-transform duration-300 text-gray-400 group-hover:text-uni-red group-hover:rotate-180 rotate-0">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </span>
                </div>
            </div>

            <div class="accordion-content overflow-hidden transition-all duration-500 ease-in-out" style="max-height: 0px; opacity: 0;">
                
                <!-- Syllabus tables go here -->

            </div>
        </section>

"""

for file_name in html_files:
    file_path = os.path.join(base_dir, file_name)
    
    if not os.path.exists(file_path):
        print(f"File not found: {file_path}")
        continue
        
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    insertion_marker = "<!-- Batch 2022-26 -->"
    
    if insertion_marker in content:
        if "2023 - 2027 Batch" in content:
            print(f"Already inserted in {file_name}")
            continue
        parts = content.split(insertion_marker, 1)
        new_content = parts[0] + new_section_html + insertion_marker + parts[1]
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Successfully inserted into {file_name}")
    else:
        print(f"Insertion marker '{insertion_marker}' not found in {file_name}")

