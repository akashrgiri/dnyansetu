import os
import glob

def fix_files():
    # The files to fix
    files = glob.glob("z:\\dnyansetu\\pages\\bba*.html")
    
    for fpath in files:
        with open(fpath, "r", encoding="utf-8") as f:
            content = f.read()
            
        original = content
        
        # 1. Bump max-height
        content = content.replace("max-height: 8000px;", "max-height: 15000px;")
        
        # 2. Add missing </div> for the accordion ONLY if it's missing.
        # Check if the file has an accordion-content structure
        if "accordion-content" in content and "bba_ib.html" not in fpath:
            # We injected `</div>\n        </section>\n    </main>` from bba_ib.html
            # But accordion files need `</div>\n            </div>\n        </section>\n    </main>`
            # Let's cleanly replace the exact end of main string
            
            wrong_end = "            </div>\n        </section>\n    </main>"
            correct_end = "            </div>\n            </div>\n        </section>\n    </main>"
            
            # Make sure we don't double add
            if wrong_end in content and correct_end not in content:
                content = content.replace(wrong_end, correct_end)
        
        if content != original:
            with open(fpath, "w", encoding="utf-8") as f:
                f.write(content)
            print(f"Patched: {os.path.basename(fpath)}")
        else:
            print(f"Skipped (No changes needed): {os.path.basename(fpath)}")

if __name__ == "__main__":
    fix_files()
