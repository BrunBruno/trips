import math
import re
import os

# === KONFIGURACJA ===
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# Zmień nazwę pliku, jeśli ma rozszerzenie np. 'path.txt' lub 'path.js'
INPUT_FILE = os.path.join(BASE_DIR, 'data/shifts', 'path.txt')
OUTPUT_FILE = os.path.join(BASE_DIR, 'data/shifts', 'path_shifted.txt')

# Twój punkt referencyjny (blisko punktu startowego)
REF_POINT = { 'lat': 50.103321, 'lng': 19.836328 }  # <-- PODAJ SWÓJ PUNKT

# === FUNKCJE POMOCNICZE (Konwersja GPS <-> Metry) ===
R = 6378137.0  # Promień Ziemi w metrach

def to_xy(point, origin):
    cos_lat = math.cos(math.radians(origin['lat']))
    x = math.radians(point['lng'] - origin['lng']) * R * cos_lat
    y = math.radians(point['lat'] - origin['lat']) * R
    return {'x': x, 'y': y}

def to_lat_lng(xy, origin):
    cos_lat = math.cos(math.radians(origin['lat']))
    lat = origin['lat'] + math.degrees(xy['y'] / R)
    lng = origin['lng'] + math.degrees(xy['x'] / (R * cos_lat))
    return {
        'lat': round(lat, 6),
        'lng': round(lng, 6)
    }

def normalize(v):
    length = math.hypot(v['x'], v['y'])
    if length == 0:
        return {'x': 0.0, 'y': 0.0}
    return {'x': v['x'] / length, 'y': v['y'] / length}

def get_right_normal(direction):
    # Obrót wektora o 90 stopni w prawo względem kierunku jazdy
    return {'x': direction['y'], 'y': -direction['x']}

# === GŁÓWNA LOGIKA ===
def run():
    if not os.path.exists(INPUT_FILE):
        print(f"Nie znaleziono pliku: {INPUT_FILE}")
        return

    # 1. Wczytanie punktów (regex wyłapie zarówno JSON, jak i luźny tekst JS)
    with open(INPUT_FILE, 'r', encoding='utf-8') as f:
        raw_content = f.read()

    pattern = r'lat\s*:\s*([\d.-]+)\s*,\s*lng\s*:\s*([\d.-]+)'
    matches = re.findall(pattern, raw_content)
    points = [{'lat': float(lat), 'lng': float(lng)} for lat, lng in matches]

    if len(points) < 2:
        print("Znaleziono za mało punktów w pliku (potrzeba minimum 2).")
        return

    origin = points[0]
    xy_points = [to_xy(p, origin) for p in points]
    ref_xy = to_xy(REF_POINT, origin)

    # 2. Obliczenie odległości i strony (prawo/lewo) punktu referencyjnego
    start_dir = normalize({
        'x': xy_points[1]['x'] - xy_points[0]['x'],
        'y': xy_points[1]['y'] - xy_points[0]['y']
    })
    start_right_normal = get_right_normal(start_dir)

    offset_distance = (
        (ref_xy['x'] - xy_points[0]['x']) * start_right_normal['x'] +
        (ref_xy['y'] - xy_points[0]['y']) * start_right_normal['y']
    )

    side = "PRAWO" if offset_distance >= 0 else "LEWO"
    print(f"Wyliczone przesunięcie: {abs(offset_distance):.2f} m w {side} względem kierunku trasy.")

    # 3. Przesuwanie kolejnych punktów z uwzględnieniem skrętów
    shifted_points = []
    total = len(xy_points)

    for i, pt in enumerate(xy_points):
        if i == 0:
            # Punkt startowy
            direction = normalize({
                'x': xy_points[1]['x'] - pt['x'],
                'y': xy_points[1]['y'] - pt['y']
            })
            normal = get_right_normal(direction)
        elif i == total - 1:
            # Punkt końcowy
            direction = normalize({
                'x': pt['x'] - xy_points[i - 1]['x'],
                'y': pt['y'] - xy_points[i - 1]['y']
            })
            normal = get_right_normal(direction)
        else:
            # Punkt środkowy (zakręt) - dwusieczna kąta
            dir_in = normalize({
                'x': pt['x'] - xy_points[i - 1]['x'],
                'y': pt['y'] - xy_points[i - 1]['y']
            })
            dir_out = normalize({
                'x': xy_points[i + 1]['x'] - pt['x'],
                'y': xy_points[i + 1]['y'] - pt['y']
            })

            n_in = get_right_normal(dir_in)
            n_out = get_right_normal(dir_out)

            bisector = normalize({
                'x': n_in['x'] + n_out['x'],
                'y': n_in['y'] + n_out['y']
            })

            # Korekta długości na ostrych zakrętach (miter limit)
            dot = bisector['x'] * n_in['x'] + bisector['y'] * n_in['y']
            scale = 1.0 / dot if dot > 0.2 else 1.0

            normal = {'x': bisector['x'] * scale, 'y': bisector['y'] * scale}

        shifted_xy = {
            'x': pt['x'] + normal['x'] * offset_distance,
            'y': pt['y'] + normal['y'] * offset_distance
        }
        shifted_points.append(to_lat_lng(shifted_xy, origin))

    # 4. Zapis wyniku w formacie gotowym do wklejenia
    lines = [f"  {{ lat: {p['lat']}, lng: {p['lng']} }}," for p in shifted_points]
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))

    print(f"Zapisano {len(shifted_points)} przesuniętych punktów do: {OUTPUT_FILE}")

if __name__ == '__main__':
    run()