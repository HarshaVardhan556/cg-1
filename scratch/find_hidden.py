import sys

with open('components/DashboardPreview.tsx', 'rb') as f:
    content = f.read()

for i, byte in enumerate(content):
    if byte > 127:
        print(f"Non-ASCII byte {hex(byte)} at offset {i}")
    elif byte < 32 and byte not in [9, 10, 13]:
        print(f"Control char {hex(byte)} at offset {i}")
