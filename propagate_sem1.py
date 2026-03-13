import re
import os

source_file = "Z:/dnyansetu/pages/bba.html"
target_files = [
    "Z:/dnyansetu/pages/bba_ba.html",
    "Z:/dnyansetu/pages/bba_bfi.html",
    "Z:/dnyansetu/pages/bba_dm.html",
    "Z:/dnyansetu/pages/bba_geb.html",
    "Z:/dnyansetu/pages/bba_gmem.html",
    "Z:/dnyansetu/pages/bba_hr.html",
    "Z:/dnyansetu/pages/bba_ib.html",
]

# 1. Read source
with open(source_file, 'r', encoding='utf-8') as f:
    source_content = f.read()

# 2. Extract Semester I block for 2023-27
# It starts at: <!-- Batch 2023 - 2027 Batch -->
# We need the table inside <div class="accordion-content..."> ... </div>
# The block starts right after <div class="accordion-content overflow-hidden transition-all duration-500 ease-in-out" style="max-height: 15000px; opacity: 1;">
# and ends when the section divider or the end of the accordion content is reached.

# More specifically, it starts at:
#                 <div class="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 mt-4 relative z-10">
# And ends at the end of the <!-- Sophisticated Section Divider --> ... </div>

start_marker = '<div class="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 mt-4 relative z-10">'
end_marker = '<!-- Bachelor of Business Administration (Business Analytics) (First Year) (2022-26) Semester - II -->'

# Find the 2023-27 batch section first
batch_start = source_content.find('<!-- Batch 2023 - 2027 Batch -->')
if batch_start == -1:
    print("Could not find 2023-27 batch in source")
    exit(1)

# Find the start of the table block
block_start = source_content.find(start_marker, batch_start)
if block_start == -1:
    print("Could not find table block start in source")
    exit(1)

# Find the end of the block (the closing div of the sophisticated section divider)
# We can just look for the next batch section as the end
next_batch_start = source_content.find('<!-- Batch 2022-26 -->', block_start)
if next_batch_start == -1:
    print("Could not find next batch in source")
    exit(1)

# The end is right before the </div></section> of the current batch
# Let's just find the last </div> before next_batch_start
search_area = source_content[block_start:next_batch_start]
# We want to grab everything up to the end of the section divider
# The section divider ends with:
#                         </span>
#                     </div>
#                 </div>

divider_end = search_area.rfind('</div>\n                </div>\n            </div>\n        </section>')
if divider_end == -1:
    # Try another way
    divider_end = search_area.rfind('</section>')
    if divider_end == -1:
        print("Could not find end of section")
        exit(1)
    
# We want the content inside the accordion-content
copied_block = search_area[:divider_end]
# Actually, the block should just be the <div> containing the table, the summary, and the divider.
# Let's extract exactly what's inside the accordion-content
accordion_start = source_content.find('<div class="accordion-content', batch_start)
accordion_start = source_content.find('>', accordion_start) + 1

# End of accordion content is before </section>
section_end = source_content.find('</section>', accordion_start)
accordion_end = source_content.rfind('</div>', accordion_start, section_end)

copied_block = source_content[accordion_start:accordion_end]
# Strip leading/trailing whitespace but keep inner formatting
copied_block = copied_block.strip() + "\n"

print(f"Extracted block size: {len(copied_block)} chars")

# 3. Paste into targets
program_names = {
    "bba_ba.html": "(Business Analytics)",
    "bba_bfi.html": "(Banking, Finance and Insurance)",
    "bba_dm.html": "(Digital Marketing)",
    "bba_geb.html": "(Global E-Business)",
    "bba_gmem.html": "(Global Management and Event Management)",
    "bba_hr.html": "(Human Resource)",
    "bba_ib.html": "(International Business)",
}

for target in target_files:
    filename = os.path.basename(target)
    prog_name = program_names.get(filename, "")
    
    with open(target, 'r', encoding='utf-8') as f:
        target_content = f.read()
        
    # Find insertion point
    t_batch_start = target_content.find('<!-- Batch 2023 - 2027 Batch -->')
    if t_batch_start == -1:
        # Fallback for hr which uses slightly different comment
        t_batch_start = target_content.find('<!-- Batch 2023-27 -->')
        if t_batch_start == -1:
            print(f"Could not find 2023-27 batch in {filename}")
            continue
            
    t_acc_start = target_content.find('<div class="accordion-content', t_batch_start)
    t_acc_end = target_content.find('>', t_acc_start) + 1
    
    # We want to insert right after the opening of accordion-content
    # Let's check if there's already a table there. If there's an empty one like:
    #                 <!-- Syllabus tables go here -->
    
    placeholder_pos = target_content.find('<!-- Syllabus tables go here -->', t_acc_end)
    
    # Customize the block for this program
    # In BBA source, the title is:
    # <h4 class="font-serif text-xl font-bold text-gray-800 drop-shadow-sm">
    #     Bachelor of Business Administration
    # </h4>
    
    replacement_title = f'<h4 class="font-serif text-xl font-bold text-gray-800 drop-shadow-sm">\n                                Bachelor of Business Administration {prog_name}\n                            </h4>'
    
    custom_block = copied_block.replace(
        '<h4 class="font-serif text-xl font-bold text-gray-800 drop-shadow-sm">\n                                Bachelor of Business Administration\n                            </h4>',
        replacement_title
    )
    
    if placeholder_pos != -1 and placeholder_pos < target_content.find('</section>', t_acc_end):
        # Replace placeholder
        new_content = target_content[:placeholder_pos] + "\n                " + custom_block + "\n" + target_content[placeholder_pos + len('<!-- Syllabus tables go here -->'):]
    else:
        # Just insert after accordion start
        # If there's already content, we might be duplicating. Let's clear the existing content first.
        t_section_end = target_content.find('</section>', t_acc_end)
        t_acc_close = target_content.rfind('</div>', t_acc_end, t_section_end)
        
        new_content = target_content[:t_acc_end] + "\n                " + custom_block + "\n            " + target_content[t_acc_close:]
        
    with open(target, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print(f"Updated {filename}")

print("Done.")
