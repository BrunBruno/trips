import os
import re

# === KONFIGURACJA ===
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FILE_PATH = os.path.join(BASE_DIR, 'data', 'path.txt')

def run():
    if not os.path.exists(FILE_PATH):
        print(f"Nie znaleziono pliku: {FILE_PATH}")
        return

    with open(FILE_PATH, 'r', encoding='utf-8') as f:
        content = f.read()

    # Wyłapuje wszystkie obiekty { lat: ..., lng: ... } (niezależnie od wcięć czy przecinków)
    pattern = r'lat\s*:\s*([\d.-]+)\s*,\s*lng\s*:\s*([\d.-]+)'
    matches = re.findall(pattern, content)

    if not matches:
        print("Nie znaleziono żadnych punktów w pliku.")
        return

    # Odwrócenie kolejności
    matches.reverse()

    # Zapisanie z powrotem do tego samego pliku
    lines = [f"  {{ lat: {lat}, lng: {lng} }}," for lat, lng in matches]
    with open(FILE_PATH, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines) + '\n')

    print(f"Odwrócono kolejność {len(matches)} punktów w pliku: {FILE_PATH}")

if __name__ == '__main__':
    run()