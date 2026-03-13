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

# 2. Extract Semester II block for 2023-27
sem2_start = source_content.find('<!-- SEMESTER II TABLE -->')
if sem2_start == -1:
    print("Could not find <!-- SEMESTER II TABLE --> in source")
    exit(1)

next_batch_start = source_content.find('<!-- Batch 2022-26 -->', sem2_start)
if next_batch_start == -1:
    next_batch_start = len(source_content)

section_end = source_content.rfind('</section>', sem2_start, next_batch_start)
if section_end == -1:
    print("Could not find </section> for 2023-27 batch")
    exit(1)

accordion_end = source_content.rfind('</div>', sem2_start, section_end)

copied_block = source_content[sem2_start:accordion_end]
# Format exactly
copied_block = "\n                <!-- SEMESTER II TABLE -->\n" + copied_block[len('<!-- SEMESTER II TABLE -->'):].strip() + "\n            "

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
        
    t_batch_start = target_content.find('<!-- Batch 2023 - 2027 Batch -->')
    if t_batch_start == -1:
        # Fallback for hr which uses slightly different comment
        t_batch_start = target_content.find('<!-- Batch 2023-27 -->')
        if t_batch_start == -1:
            print(f"Could not find 2023-27 batch in {filename}")
            continue

    t_next_batch = target_content.find('<!-- Batch 2022-26 -->', t_batch_start)
    if t_next_batch == -1:
        t_next_batch = len(target_content)

    if '<!-- SEMESTER II TABLE -->' in target_content[t_batch_start:t_next_batch]:
        print(f"Semester II already exists in {filename}")
        continue
            
    t_acc_start = target_content.find('<div class="accordion-content', t_batch_start)
    t_section_end = target_content.rfind('</section>', t_acc_start, t_next_batch)
    t_acc_close = target_content.rfind('</div>', t_acc_start, t_section_end)
    
    # Customize the block for this program
    replacement_title = f'<h4 class="font-serif text-xl font-bold text-gray-800 drop-shadow-sm">\n                                Bachelor of Business Administration {prog_name}\n                            </h4>'
    
    custom_block = copied_block.replace(
        '<h4 class="font-serif text-xl font-bold text-gray-800 drop-shadow-sm">\n                                Bachelor of Business Administration\n                            </h4>',
        replacement_title
    )
    
    new_content = target_content[:t_acc_close] + custom_block + target_content[t_acc_close:]
        
    with open(target, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print(f"Updated {filename}")

print("Done.")
