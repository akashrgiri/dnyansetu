import re
import sys

def main():
    targets = [
        "z:\\dnyansetu\\pages\\bba.html",
        "z:\\dnyansetu\\pages\\bba_ba.html",
        "z:\\dnyansetu\\pages\\bba_bfi.html",
        "z:\\dnyansetu\\pages\\bba_dm.html",
        "z:\\dnyansetu\\pages\\bba_geb.html",
        "z:\\dnyansetu\\pages\\bba_gmem.html"
    ]
    
    # bba_ib.html is mostly unbroken. It has the correct 2022-26 container closing tag and the REST of the batches.
    # We will use bba_ib.html's tail end to reconstruct the target files!
    
    source_file = "z:\\dnyansetu\\pages\\bba_ib.html"
    with open(source_file, "r", encoding="utf-8") as f:
        source_html = f.read()

    # Get the proper Sem 7 & 8 block (we already verified this works and has length 25003)
    sem7_idx = source_html.find("<!-- Bachelor of Business Administration (International Business) (Fourth Year) (2022-26) Semester - VII -->")
    start_str = "<!-- Sophisticated Section Divider -->"
    start_idx = source_html.rfind(start_str, 0, sem7_idx)
    
    end_str = '<!-- Summary Text Information -->\n                <div class="mt-4 flex flex-col gap-2 text-sm font-bold text-gray-700">\n                    <p>Weekly Teaching Hours: <span class="relative z-10">45</span>\n                    </p>\n                    <p>Total Credits: <span class="relative z-10">19</span>\n                    </p>\n                </div>'
    end_idx = source_html.find(end_str, sem7_idx)
    
    extracted_block = source_html[start_idx : end_idx + len(end_str)]
    print(f"Correct extracted block size: {len(extracted_block)}")
    
    # -------------------------------------------------------------
    # NEW CRITICAL STEP: Extract the END tail of `bba_ib.html`
    # This tail contains `</div></article>` for 2022-26, and all the previous batches (2021-24), plus footer, etc.
    # It starts right after the `end_idx + len(end_str)`
    
    source_tail = source_html[end_idx + len(end_str):]
    # Verify that it starts with the expected closing tags
    print(f"Tail preview: {repr(source_tail[:100])}")
    # -------------------------------------------------------------

    for target in targets:
        with open(target, "r", encoding="utf-8") as f:
            target_html = f.read()
            
        print(f"Fixing {target}...")
        
        # We know Sem VI header is unique per file for the 2022-26 batch.
        sem6_match = re.search(r'<!-- (Bachelor of Business Administration.*?) \(Third.*?Year.*?\) \(2022-26\) Semester - VI', target_html)
        if not sem6_match:
            print(f"  Error: Could not find Sem VI in {target}")
            continue
            
        program_name = sem6_match.group(1).strip()
        print(f"  Program name matched: {program_name}")
        
        sem6_start = sem6_match.start()
        
        # Valid content ends after the Summary Text of Sem VI.
        summary_end = target_html.find('<!-- Summary Text Information -->', sem6_start)
        if summary_end == -1:
            print(f"  Error: Could not find Sem VI summary text in {target}")
            continue
            
        # The summary text block ends precisely after the `</div>` that closes it.
        # It usually contains 2 `<p>` tags and ends with `</div>`.
        valid_content_end = target_html.find('</div>', target_html.find('Total Credits:', summary_end)) + 6
        
        # Now we construct the exact cleaned HTML!
        # 1. Target file up to the end of Sem VI Summary Text
        # 2. Add NewLine padding
        # 3. Our correctly formatted Sem 7 & 8 block (with the program name replaced)
        # 4. The TAIL from bba_ib.html (with program names replaced so the older batches read correctly for this page!)
        
        custom_block = extracted_block.replace("Bachelor of Business Administration (International Business)", program_name)
        custom_tail = source_tail.replace("Bachelor of Business Administration (International Business)", program_name)
        
        reconstructed_html = target_html[:valid_content_end] + "\n\n" + custom_block + custom_tail
        
        with open(target, "w", encoding="utf-8") as f:
            f.write(reconstructed_html)
            
        print(f"  Successfully fully restored {target}")

if __name__ == "__main__":
    main()
