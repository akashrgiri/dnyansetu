
import os
import re
import json

target_dir = r"Z:\dnyansetu\pages"

# Mapping of filename to keywords
file_keywords = {
    "bba.html": "bba undergraduate business",
    "bba_ba.html": "bba business analytics data undergraduate",
    "bba_bfi.html": "bba banking finance insurance undergraduate bfi",
    "bba_dm.html": "bba digital marketing undergraduate dm",
    "bba_geb.html": "bba global e-business undergraduate geb",
    "bba_gmem.html": "bba global marketing event management undergraduate gmem",
    "bba_hr.html": "bba hr human resource management undergraduate",
    "bba_ib.html": "bba international business undergraduate ib",
    "bba_sm.html": "bba services management undergraduate sm",
    "mba_abm.html": "mba agribusiness agricultural agriculture postgraduate abm",
    "mba_ba.html": "mba business analytics data postgraduate",
    "mba_bfs.html": "mba banking finance financial services postgraduate bfs",
    "mba_dm.html": "mba digital marketing postgraduate dm",
    "mba_fin.html": "mba finance financial postgraduate",
    "mba_hhm.html": "mba hospital healthcare management postgraduate hhm",
    "mba_hrm.html": "mba hr human resource management postgraduate",
    "mba_ib.html": "mba international business postgraduate ib",
    "mba_mkt.html": "mba marketing postgraduate",
    "mba_oscm.html": "mba operations supply chain management postgraduate oscm"
}

def clean_text(text):
    text = re.sub(r'<[^>]+>', ' ', text)
    text = ' '.join(text.split())
    return text

def process_file(file_path):
    print(f"Processing {os.path.basename(file_path)}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Extract Title
    title_match = re.search(r'<title[^>]*>(.*?)</title>', content, re.DOTALL)
    title = "Unknown Program"
    if title_match:
        raw_title = title_match.group(1)
        title = clean_text(raw_title.replace("- Syllabus", "").replace("– Syllabus", ""))

    # 2. Process Rows (Inject IDs and Extract Info)
    courses = []
    
    # Regex to find TR blocks
    # Capturing: Group 1 (Start), Group 2 (Content), Group 3 (End)
    row_pattern = re.compile(r'(<tr[^>]*>)(.*?)(</tr>)', re.DOTALL)
    td_pattern = re.compile(r'<td[^>]*>(.*?)</td>', re.DOTALL)

    def row_processor(match):
        tr_open = match.group(1)
        tr_content = match.group(2)
        tr_close = match.group(3)

        cols = td_pattern.findall(tr_content)
        
        # Check if this is a syllabus row
        if len(cols) > 3:
            col1 = clean_text(cols[0]) # S.No
            col2 = clean_text(cols[1]) # Code
            col3 = clean_text(cols[2]) # Name
            
            if col1.isdigit() and col2 and col3:
                # It's a valid course row
                course_data = {
                    "name": col3,
                    "code": col2,
                    "id": col2
                }
                
                # Deduplicate based on name (or code+name) for the search index
                if not any(c['code'] == col2 for c in courses):
                    courses.append(course_data)
                
                # Inject ID if not present
                if f'id="{col2}"' not in tr_open:
                    tr_open = tr_open.replace('<tr', f'<tr id="{col2}"')
                
                # Inject scroll margin and focus transition
                # We add 'group/row' to enable child transitions if needed, and scroll-mt-24
                # We also add a transition class for the glow effect
                # AND ensure tabindex="-1" so it is focusable for accessibility/auto-focus requirements
                if 'scroll-mt-24' not in tr_open:
                     # Add classes for focus effect: transition-all duration-1000, etc.
                     if 'class="' in tr_open:
                         tr_open = tr_open.replace('class="', 'class="scroll-mt-24 transition-all duration-1000 outline-none ')
                     else:
                         tr_open = tr_open.replace('<tr', '<tr class="scroll-mt-24 transition-all duration-1000 outline-none"')
                
                if 'tabindex' not in tr_open:
                     tr_open = tr_open.replace('<tr', '<tr tabindex="-1"')



        
        return tr_open + tr_content + tr_close

    # Apply modifications to content
    new_content = row_pattern.sub(row_processor, content)
    
    # Save file back if changed
    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"  - Injected IDs into {os.path.basename(file_path)}")

    filename = os.path.basename(file_path)
    return {
        "title": title,
        "link": filename,
        "keywords": file_keywords.get(filename, ""),
        "courses": courses
    }

# Process all files
search_data = []
files = [os.path.join(target_dir, f) for f in os.listdir(target_dir) if f.endswith('.html')]

for f in files:
    if os.path.basename(f) in file_keywords:
        data = process_file(f)
        search_data.append(data)

# Generate JS Content
# We use double curly braces {{ }} for literal JS braces to avoid f-string errors
js_content = f"""
const searchData = {json.dumps(search_data, indent=4)};

document.addEventListener('DOMContentLoaded', function() {{
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const searchContainer = document.querySelector('.search-container');
    const clearButton = document.getElementById('searchClear');

    if (!searchInput || !searchResults) return;

    // Clear Button Logic
    function toggleClearButton() {{
        if (searchInput.value.trim().length > 0) {{
            clearButton.classList.remove('hidden');
        }} else {{
            clearButton.classList.add('hidden');
        }}
    }}

    searchInput.addEventListener('input', toggleClearButton);
    
    if (clearButton) {{
        clearButton.addEventListener('click', () => {{
            searchInput.value = '';
            toggleClearButton();
            searchResults.classList.add('hidden');
            searchInput.focus();
        }});
    }}

    // Filter Logic
    searchInput.addEventListener('input', function(e) {{
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length === 0) {{
            searchResults.classList.add('hidden');
            return;
        }}

        // Search in Title, Keywords, AND Courses
        const filtered = searchData.reduce((acc, item) => {{
            const matchTitle = item.title.toLowerCase().includes(query);
            const matchKeywords = item.keywords.includes(query);
            
            // Match Name OR Code
            const matchedCourses = item.courses.filter(c => 
                c.name.toLowerCase().includes(query) || 
                c.code.toLowerCase().includes(query)
            );
            
            if (matchTitle || matchKeywords) {{
                // If program matches, add generic program entry
                acc.push({{
                    ...item,
                    displayLink: item.link,
                    displayName: item.title,
                    displaySubtitle: "Syllabus & Program Details"
                }});
            }}
            
            // Add entries for specific matched courses
            matchedCourses.forEach(course => {{
                acc.push({{
                    ...item,
                    displayLink: `${{item.link}}#${{course.id}}`,
                    displayName: `${{course.name}} <span class="bg-uni-red/5 text-uni-red/80 text-[10px] font-bold px-1.5 py-0.5 rounded ml-2 tracking-wider">${{course.code}}</span>`,
                    displaySubtitle: `Course in <span class="text-uni-red font-medium">${{item.title}}</span>`,
                    isCourse: true
                }});
            }});
            
            return acc;
        }}, []);

        renderResults(filtered.slice(0, 12));
    }});

    // Render Results
    function renderResults(results) {{
        if (results.length === 0) {{
            searchResults.innerHTML = `
                <div class="px-4 py-8 text-center text-gray-500">
                    <p class="text-sm">No results found.</p>
                </div>
            `;
        }} else {{
            searchResults.innerHTML = results.map((item, index) => {{
                // Dynamic styling for the result item
                // Requirement: soft warm-gold glow (#C5A059) and a slight horizontal slide animation
                return `
                <a href="${{item.displayLink}}" 
                   class="block px-4 py-3 border-b border-gray-50 last:border-0 group transition-all duration-300 hover:bg-white hover:pl-6 hover:shadow-[inset_2px_0_0_0_#c5a059] relative overflow-hidden"
                   id="result-item-${{index}}">
                    <!-- Hover Glow Background -->
                    <div class="absolute inset-0 bg-warm-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div class="relative z-10 flex items-center justify-between">
                        <div class="text-sm font-semibold text-gray-800 group-hover:text-uni-maroon transition-colors">
                            ${{item.displayName}}
                        </div>
                        ${{item.isCourse ? '<span class="text-xs text-warm-gold opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">Go to row &rarr;</span>' : ''}}
                    </div>
                    <div class="relative z-10 text-xs text-gray-400 mt-0.5 group-hover:text-gray-500 transition-colors">${{item.displaySubtitle}}</div>
                </a>
                `;
            }}).join('');
        }}
        
        searchResults.classList.remove('hidden');
    }}

    // Close on click outside
    document.addEventListener('click', function(e) {{
        if (searchContainer && !searchContainer.contains(e.target)) {{
            searchResults.classList.add('hidden');
        }}
    }});

    // Close on click INSIDE results (selecting an item)
    searchResults.addEventListener('click', function(e) {{
        const link = e.target.closest('a');
        if (link) {{
            searchResults.classList.add('hidden');
            
            // Handle same-page hash clicks (hashchange won't fire if hash is same)
            const href = link.getAttribute('href');
            if (href && href.includes('#')) {{
                const targetHash = href.substring(href.indexOf('#'));
                // If we are already on this page/hash, or if the hash is just being updated
                // We want to force the highlight logic.
                // Note: If hash IS different, the browser updates it and hashchange fires.
                // But we can just run it anyway? 
                // Running it twice (once here, once on hashchange) is harmless (just restarts animation).
                // But to be cleaner, we check.
                
                if (window.location.hash === targetHash) {{
                    // Force re-run logic
                    handleDeepLink();
                }}
            }}
        }}
    }});

    // Focus effects for parent container
    searchInput.addEventListener('focus', () => {{
        searchContainer.classList.add('ring-2', 'ring-warm-gold/30', 'border-warm-gold');
        searchContainer.classList.remove('border-white/20');
        searchContainer.classList.add('bg-white/20'); // Slightly more opaque
    }});
    
    searchInput.addEventListener('blur', () => {{
        searchContainer.classList.remove('ring-2', 'ring-warm-gold/30', 'border-warm-gold');
        searchContainer.classList.add('border-white/20');
        searchContainer.classList.remove('bg-white/20');
    }});
    
    // Highlight Row Logic (Deep Linking)
    function handleDeepLink() {{
        if (window.location.hash) {{
            const targetId = window.location.hash.substring(1);
            // escape special chars if needed, but IDs should be safe
            const targetRow = document.getElementById(targetId);
            
            if (targetRow) {{
                // Accordion Expansion Logic
                const accordionContent = targetRow.closest('.accordion-content');
                if (accordionContent && (accordionContent.classList.contains('max-h-0') || accordionContent.classList.contains('hidden'))) {{
                    const trigger = accordionContent.previousElementSibling;
                    if (trigger && trigger.onclick) {{
                        trigger.click();
                    }} else if (trigger) {{
                        // Fallback
                         accordionContent.classList.remove('max-h-0', 'opacity-0');
                         accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
                    }}
                }}
    
                // Scroll & Focus
                setTimeout(() => {{
                    targetRow.scrollIntoView({{ behavior: 'smooth', block: 'center' }});
                    targetRow.focus({{ preventScroll: true }});
                }}, 300);
                
                // Visual Highlight Effects
                setTimeout(() => {{
                    targetRow.classList.add('relative', 'z-10');
                    targetRow.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                    targetRow.style.backgroundColor = 'rgba(197, 160, 89, 0.15)';
                    targetRow.style.boxShadow = '0 0 15px rgba(197, 160, 89, 0.2)';
                    targetRow.style.transform = 'scale(1.005) translateX(5px)';
                    
                    // Cleanup
                    setTimeout(() => {{
                        targetRow.style.backgroundColor = '';
                        targetRow.style.boxShadow = '';
                        targetRow.style.transform = '';
                        targetRow.style.backgroundColor = 'rgba(197, 160, 89, 0.05)';
                        setTimeout(() => {{
                             targetRow.style.backgroundColor = '';
                             targetRow.classList.remove('relative', 'z-10');
                        }}, 2000);
                    }}, 1500);
                }}, 500);
            }}
        }}
    }}

    // Run on load
    handleDeepLink();

    // Run on hash change (same-page navigation)
    window.addEventListener('hashchange', handleDeepLink);
}});
"""

# Write to search.js
output_path = os.path.join(target_dir, "search.js")
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"Updated {output_path} with Global Search System logic.")
