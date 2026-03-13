
import os
import re

target_dir = r"c:\Users\akash.giri\.gemini\antigravity\scratch\mit_wpu_header"

def expand_accordions(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Expand Content
    # Target: class="accordion-content max-h-0 overflow-hidden transition-all duration-500 ease-in-out opacity-0"
    # Replacement: class="accordion-content overflow-hidden transition-all duration-500 ease-in-out" style="max-height: 8000px; opacity: 1;"
    
    pattern_content = r'class="accordion-content max-h-0 overflow-hidden transition-all duration-500 ease-in-out opacity-0"'
    replacement_content = 'class="accordion-content overflow-hidden transition-all duration-500 ease-in-out" style="max-height: 8000px; opacity: 1;"'
    
    new_content = content.replace(pattern_content, replacement_content)
    
    # 2. Rotate Icon
    # Target: <span class="transform transition-transform ...">
    # We want to add rotate-180 if not present
    # Regex to find the specific span. It usually follows the title.
    # We can look for the span that has 'transform' and 'transition-transform' inside the accordion trigger logic
    
    # Let's be specific to the known structure in these files
    # <span class="transform transition-transform duration-300 text-gray-400 group-hover:text-uni-red group-hover:rotate-180">
    
    # We'll use regex to make it flexible for whitespace
    span_pattern = re.compile(r'(<span[^>]*class="[^"]*transform transition-transform[^"]*")([^>]*)>')
    
    def span_replacer(match):
        full_tag = match.group(0)
        # check if already has rotate-180 in the class string (excluding group-hover:rotate-180)
        if ' rotate-180' in full_tag and 'group-hover:rotate-180' not in full_tag: 
            # This check is tricky because group-hover:rotate-180 contains rotate-180
            # simpler: check if ' rotate-180"' or ' rotate-180 ' exists
            pass
        
        # safer approach: just append it to the class list if not strictly present at end
        # The string match.group(1) is the start until the end of class attr quote usually?
        # No, match.group(1) is `<span ... class="... ..."` part?
        # My regex `(<span[^>]*class="[^"]*transform transition-transform[^"]*")` might not capture the whole class attr if it's long.
        
        # Let's try string replacement for the specific known class string first, it's safer for these generated files.
        return full_tag
    
    target_span_class = 'class="transform transition-transform duration-300 text-gray-400 group-hover:text-uni-red group-hover:rotate-180"'
    replacement_span_class = 'class="transform transition-transform duration-300 text-gray-400 group-hover:text-uni-red group-hover:rotate-180 rotate-180 active-accordion"'
    
    if target_span_class in new_content:
        new_content = new_content.replace(target_span_class, replacement_span_class)
    
    # 3. Add active-accordion class to the trigger div?
    # <div class="cursor-pointer group mb-6" onclick="toggleAccordion(this)">
    # Becomes: <div class="cursor-pointer group mb-6 active-accordion" onclick="toggleAccordion(this)">
    
    trigger_class = 'class="cursor-pointer group mb-6"'
    replacement_trigger_class = 'class="cursor-pointer group mb-6 active-accordion"'
    
    if trigger_class in new_content:
        new_content = new_content.replace(trigger_class, replacement_trigger_class)

    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Expanded accordion in {os.path.basename(file_path)}")
    else:
        print(f"No changes (already expanded or pattern mismatch) in {os.path.basename(file_path)}")

files = [os.path.join(target_dir, f) for f in os.listdir(target_dir) if f.endswith('.html')]

for f in files:
    expand_accordions(f)
