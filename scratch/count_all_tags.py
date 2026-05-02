import re

with open('components/DashboardPreview.tsx', 'r') as f:
    content = f.read()

# Count tags including those in comments
opening_divs = len(re.findall(r'<div', content))
closing_divs = len(re.findall(r'</div', content))

print(f"divs: {opening_divs} / {closing_divs}")
