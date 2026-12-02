# Runs after "npx cap add android": camera permission (QR scanner) + Taka Pay icon.
import os, shutil
from PIL import Image
man = 'android/app/src/main/AndroidManifest.xml'
s = open(man, encoding='utf8').read()
if 'android.permission.CAMERA' not in s:
    s = s.replace('<application', '    <uses-permission android:name="android.permission.CAMERA" />\n    <uses-feature android:name="android.hardware.camera" android:required="false" />\n\n    <application', 1)
open(man, 'w', encoding='utf8').write(s)
res = 'android/app/src/main/res'
shutil.rmtree(res + '/mipmap-anydpi-v26', ignore_errors=True)   # use plain PNG icons
src = Image.open('icon-512.png').convert('RGBA')
for d, n in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
    os.makedirs(f'{res}/mipmap-{d}', exist_ok=True)
    im = src.resize((n, n), Image.LANCZOS)
    for name in ('ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png'):
        im.save(f'{res}/mipmap-{d}/{name}')
print('Manifest and icons customized.')
