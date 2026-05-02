import re

with open('components/DashboardPreview.tsx', 'r') as f:
    lines = f.readlines()

opens = []
for i, line in enumerate(lines):
    # Match self-closing tags first
    line_clean = re.sub(r'<(div|main|section|motion\.div)\b[^>]*?/>', '', line)
    
    # Match opening tags
    for m in re.finditer(r'<(div|main|section|motion\.div)\b', line_clean):
        opens.append((i+1, m.group(1)))
    
    # Match closing tags
    for m in re.finditer(r'</(div|main|section|motion\.div)>', line_clean):
        if opens:
            last_open_line, last_open_tag = opens.pop()
            if last_open_tag != m.group(1):
                print(f"Mismatch at line {i+1}: closed {m.group(1)} but last open was {last_open_tag} at line {last_open_line}")
        else:
            print(f"Unexpected closing tag at line {i+1}: {m.group(1)}")

if opens:
    print(f"Unclosed tags: {opens}")
