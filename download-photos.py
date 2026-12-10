"""Optional HireWise photo downloader. Run from the project directory."""
import json
import pathlib
import urllib.request
import urllib.error

root = pathlib.Path(__file__).resolve().parent
photos = json.loads((root / 'assets/photos/manifest.json').read_text())
headers = {
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'Accept': 'image/jpeg,image/*;q=0.9,*/*;q=0.5',
    'Referer': 'https://www.pexels.com/',
}
failed = []
for photo in photos:
    path = root / photo['local']
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists() and path.read_bytes().startswith(b'\xff\xd8'):
        print('Already saved:', path.name)
        continue
    try:
        request = urllib.request.Request(photo['remote'], headers=headers)
        with urllib.request.urlopen(request, timeout=30) as response:
            data = response.read()
        if not data.startswith(b'\xff\xd8') or not data.endswith(b'\xff\xd9'):
            raise ValueError('Response is not a complete JPEG')
        path.write_bytes(data)
        print('Saved:', path.name)
    except Exception as exc:
        print('Could not download:', path.name, exc)
        failed.append(photo)
if failed:
    print('\nDownload the remaining photographs using your browser and save them as indicated:')
    for photo in failed:
        print(f"{photo['page']} -> {photo['local']}")
    raise SystemExit(1)
print('\nAll photographs are available locally.')
