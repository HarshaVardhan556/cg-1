with open('components/DashboardPreview.tsx', 'r') as f:
    content = f.read()

print("Parens:", content.count('('), "/", content.count(')'))
print("Braces:", content.count('{'), "/", content.count('}'))
print("Brackets:", content.count('['), "/", content.count(']'))
