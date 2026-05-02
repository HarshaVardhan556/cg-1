import re

with open('components/DashboardPreview.tsx', 'r') as f:
    content = f.read()

# Strip JSX comments
content = re.sub(r'\{/\*.*?\*/\}', '', content, flags=re.DOTALL)

# Count tags
opening_divs = len(re.findall(r'<div', content))
closing_divs = len(re.findall(r'</div', content))
opening_main = len(re.findall(r'<main', content))
closing_main = len(re.findall(r'</main', content))
opening_section = len(re.findall(r'<section', content))
closing_section = len(re.findall(r'</section', content))
opening_motion_div = len(re.findall(r'<motion\.div', content))
closing_motion_div = len(re.findall(r'</motion\.div', content))

print(f"divs: {opening_divs} / {closing_divs}")
print(f"main: {opening_main} / {closing_main}")
print(f"section: {opening_section} / {closing_section}")
print(f"motion.div: {opening_motion_div} / {closing_motion_div}")
