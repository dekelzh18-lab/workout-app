# בונה את המוקאפ הלחיץ: מחבר את המסכים שב-src לקובץ index.html אחד.
# הרצה: python3 build.py   (מתוך תיקיית mockup)
# התמונות (img/*.svg) נכנסות לקובץ כ-data URI, כדי שיעבוד גם כ-Artifact.
import base64, os, re

HERE = os.path.dirname(os.path.abspath(__file__))

# סדר המסכים ושמם ברשימה. המזהה = שם הקובץ ב-src = העוגן (#) בקישורים.
SCREENS = [
    ('Welcome', 'כניסה ראשונה'),
    ('Main', 'בית'),
    ('Setup', 'אימון חדש'),
    ('Preview', 'תצוגה מקדימה'),
    ('Pick', 'החלפה מהספרייה'),
    ('ActiveTimer', 'אימון בבית (טיימר)'),
    ('ActiveSets', 'אימון במכון (סטים)'),
    ('Rest', 'מנוחה'),
    ('Done', 'סיום'),
    ('Library', 'ספרייה'),
    ('Exercise', 'דף תרגיל'),
    ('Levels', 'הסבר הרמות'),
    ('History', 'היסטוריה'),
    ('WorkoutDetails', 'פרטי אימון'),
    ('Settings', 'הגדרות'),
]
IDS = {s for s, _ in SCREENS}

cache = {}
def data_uri(m):
    name = m.group(1)
    if name not in cache:
        raw = open(os.path.join(HERE, 'img', name), 'rb').read()
        cache[name] = 'data:image/svg+xml;base64,' + base64.b64encode(raw).decode()
    return cache[name]

# סרגל הלשוניות התחתון. במסך כותבים %%TABS:Main%% (או Library וכו') כדי לסמן את הלשונית הפעילה.
TABS = [
    ('Main', 'בית', '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'),
    ('History', 'היסטוריה', '<path d="M5 20V11M12 20V5M19 20v-6"/>'),
    ('Library', 'ספרייה', '<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>'),
    ('Settings', 'הגדרות', '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),
]
def tabs(m):
    on = m.group(1)
    out = []
    for sid, label, icon in TABS:
        cur = sid == on
        style = ('color: #2340d8; font-weight: 500; box-shadow: inset 0 3px 0 #2340d8' if cur else 'color: #596070')
        attr = ' aria-current="page"' if cur else ''
        out.append(f'<a href="#{sid}"{attr} style="min-height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; font-size: 13px; text-decoration: none; {style}">'
                   f'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{icon}</svg>{label}</a>')
    return ('<nav aria-label="ניווט" style="position: sticky; bottom: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); '
            'border-top: 1px solid #e3e5ea; background: #ffffff; padding-bottom: 18px; margin-top: auto">' + ''.join(out) + '</nav>')

later = set()
def link(m):
    target = m.group(1)
    if target in IDS:
        return m.group(0)
    later.add(target)
    return f'href="#{target}" data-later="1"'

sections = []
for sid, title in SCREENS:
    body = open(os.path.join(HERE, 'src', sid + '.html')).read().strip()
    body = re.sub(r'%%TABS:(\w+)%%', tabs, body)
    body = re.sub(r'href="#(\w+)"', link, body)
    sections.append(f'<section class="scr" id="{sid}" data-title="{title}">{body}</section>')

nav = ''.join(f'<a href="#{sid}">{i + 1}. {t}</a>' for i, (sid, t) in enumerate(SCREENS))
html = open(os.path.join(HERE, 'src', '_shell.html')).read()
html = html.replace('%%NAV%%', nav).replace('%%SCREENS%%', '\n'.join(sections))
# כל תמונה נכנסת פעם אחת (אובייקט IMG), והתגים מקבלים אותה בטעינה. כך הקובץ קטן גם כשתמונה חוזרת הרבה.
html = html.replace('src="img/', 'data-src="img/')
names = sorted(set(re.findall(r'img/[\w-]+\.svg', html)))
table = ',\n'.join(f'"{n}":"{data_uri(re.match(r"img/(.+)", n))}"' for n in names)
html = html.replace('%%IMGS%%', '{\n' + table + '\n}')
open(os.path.join(HERE, 'index.html'), 'w').write(html)
print(f'index.html: {len(html) // 1024} KB, {len(SCREENS)} מסכים. קישורים לסבב הבא: {sorted(later)}')
