# 벽돌 무늬를 만들어 index.src.html 을 index.html 로 완성한다.
import random
random.seed(7)
W, H, J = 84, 28, 3
out = ['<rect class="joint" width="336" height="168"/>']
for r in range(6):
    y = r * H
    for c in range(-1, 4):
        x = c * W + (W // 2 if r % 2 else 0)
        if x >= 336 or x + W <= 0: continue
        if not r % 2 and c == -1: continue
        out.append((r, x, y))
tones, rects = {}, []
for item in out[1:]:
    r, x, y = item
    key = (r, x % 336)
    tones.setdefault(key, random.choice('1122334'))
    t = tones[key]
    rects.append(f'<rect class="b{t}" x="{x}" y="{y}" width="{W-J}" height="{H-J}"/><rect class="lit" x="{x}" y="{y}" width="{W-J}" height="2"/><rect class="dim" x="{x}" y="{y+H-J-3}" width="{W-J}" height="3"/>')
src = open('index.src.html', encoding='utf8').read()
open('index.html', 'w', encoding='utf8').write(src.replace('<!--BRICKS-->', out[0] + ''.join(rects)))
print(len(rects), 'bricks')
