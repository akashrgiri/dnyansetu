import re
import sys

def main():
    source_file = "z:\\dnyansetu\\pages\\bba_ib.html"
    targets = [
        "z:\\dnyansetu\\pages\\bba.html",
        "z:\\dnyansetu\\pages\\bba_ba.html",
        "z:\\dnyansetu\\pages\\bba_bfi.html",
        "z:\\dnyansetu\\pages\\bba_dm.html",
        "z:\\dnyansetu\\pages\\bba_geb.html",
        "z:\\dnyansetu\\pages\\bba_gmem.html"
    ]
    
    with open(source_file, "r", encoding="utf-8") as f:
        source_html = f.read()

    # Exact end string of the Semester VIII Summary Text
    end_str = '<!-- Summary Text Information -->\n                <div class="mt-4 flex flex-col gap-2 text-sm font-bold text-gray-700">\n                    <p>Weekly Teaching Hours: <span class="relative z-10">45</span>\n                    </p>\n                    <p>Total Credits: <span class="relative z-10">19</span>\n                    </p>\n                </div>'
    
    sem7_idx = source_html.find("<!-- Bachelor of Business Administration (International Business) (Fourth Year) (2022-26) Semester - VII -->")
    start_str = "<!-- Sophisticated Section Divider -->"
    start_idx = source_html.rfind(start_str, 0, sem7_idx)
    end_idx = source_html.find(end_str, sem7_idx)
    
    if sem7_idx == -1 or start_idx == -1 or end_idx == -1:
        print("Could not find start or end block in bba_ib.html")
        sys.exit(1)
        
    extracted_block = source_html[start_idx : end_idx + len(end_str)]
    print(f"Extracted block length: {len(extracted_block)}")

    for target in targets:
        with open(target, "r", encoding="utf-8") as f:
            target_html = f.read()
            
        print(f"Processing {target}...")
        
        # 1. Deduce program name
        name_match = re.search(r'<!-- (Bachelor of Business Administration[^\(]*?(?:\(.*?\))?) \(Third Year(?:.*?)\) \(2022-26\) Semester - VI', target_html)
        if not name_match:
            name_match = re.search(r'<!-- (Bachelor of Business Administration.*?) \(Third Year\)', target_html)
            
        if not name_match:
            name_match = re.search(r'<!-- (Bachelor of Business Administration.*?) \(Third', target_html)
            
        if name_match:
            program_name = name_match.group(1).strip()
            print(f"  Detected program name: '{program_name}'")
        else:
            print("  Could not detect program name!")
            continue
            
        custom_block = extracted_block.replace("Bachelor of Business Administration (International Business)", program_name)
        
        # 2. Insert point:
        # Before the last </div> \s* </section> \s* </main>
        
        insert_pt = re.search(r'(</div>\s*</section>\s*</main>)', target_html)
        if not insert_pt:
            print(f"  Error: Could not find insertion point in {target}")
            continue
            
        split_idx = insert_pt.start()
        
        new_target_html = target_html[:split_idx] + "\n\n" + custom_block + "\n            " + target_html[split_idx:]
        
        with open(target, "w", encoding="utf-8") as f:
            f.write(new_target_html)
            
        print(f"  Successfully updated {target}")

if __name__ == "__main__":
    main()
