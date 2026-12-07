# 검수 정오 적용: python sp/fix.py sp/fix_XX.json
# 형식: [[파일, 옛 문자열, 새 문자열], ...]. 옛 문자열은 그 파일에서 정확히 한 번 나와야 한다(아니면 멈춘다).
import json, sys, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
L = json.load(open(sys.argv[1], encoding='utf-8'))
files = {}
bad = []
for f, a, b in L:
    s = files.get(f) or open(f, encoding='utf-8').read()
    n = s.count(a)
    if n != 1:
        bad.append((f, n, a[:60])); continue
    files[f] = s.replace(a, b)
if bad:
    for x in bad: print('FAIL', x)
    sys.exit(1)
for f, s in files.items():
    open(f, 'w', encoding='utf-8', newline='').write(s)
print('ok', len(L))
