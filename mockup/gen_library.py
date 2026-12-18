# מייצר את מסכי הספרייה (Library) וההחלפה מהספרייה (Pick) מרשימת תרגילים אחת.
# הרצה: python3 gen_library.py  ואחריו python3 build.py
import os
HERE = os.path.dirname(os.path.abspath(__file__))
STAND = 'img/stand_lite_front.svg'
P1 = 'font-size: 13px; padding: 3px 8px; border-radius: 8px; background: #c4290c; color: #ffffff'
P2 = 'font-size: 13px; padding: 3px 8px; border-radius: 8px; background: #ffd2c2; color: #6b1d0a'
# שם, תמונה, מיקום וציוד, קושי, שרירים ראשיים, משניים, מועדף
EX = [
    ('סקוואט', 'img/squat_side_lite.svg', 'בית ומכון · משקל גוף', 2, ['ארבע ראשי', 'ישבן'], ['המסטרינג'], True),
    ('שכיבות סמיכה', 'img/pushup_side_lite.svg', 'בית ומכון · משקל גוף', 2, ['חזה'], ['כתף קדמית', 'יד אחורית'], True),
    ('חתירה בהטיה עם מוט', 'img/row_side_lite.svg', 'מכון · מוט', 2, ['גב רחב', 'טרפז ומעוינים'], ['יד קדמית'], False),
    ('חתירה הפוכה מתחת לשולחן', STAND, 'בית · שולחן יציב', 2, ['גב רחב', 'טרפז ומעוינים'], ['יד קדמית'], False),
    ('לאנג׳ים לאחור', STAND, 'בית ומכון · משקל גוף', 2, ['ארבע ראשי', 'ישבן'], ['המסטרינג'], False),
    ('גשר ישבן ברגל אחת', STAND, 'בית · מזרן', 1, ['ישבן'], ['המסטרינג'], False),
    ('סופרמן', STAND, 'בית · מזרן', 1, ['גב תחתון'], ['ישבן'], False),
    ('פלאנק', STAND, 'בית ומכון · מזרן', 1, ['בטן ישרה'], ['כתפיים'], True),
    ('לחיצת כתפיים עם משקולות', STAND, 'מכון · משקולות יד', 2, ['כתף קדמית', 'כתף צדדית'], ['יד אחורית'], False),
    ('מתח', STAND, 'מכון · מוט מתח', 3, ['גב רחב'], ['יד קדמית'], False),
]
DOTS = {1: '●○○', 2: '●●○', 3: '●●●'}
STAR = '<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.4l-5.6 3 1.1-6.3L3 9.7l6.2-.9z"/></svg>'

def row(e, pick=False):
    name, img, where, lvl, p1, p2, fav = e
    op = '1' if img != STAND else '0.5'
    tags = ''.join(f'<span style="{P1}">{t}</span>' for t in p1) + ''.join(f'<span style="{P2}">{t}</span>' for t in p2)
    side = (f'<a href="#Preview" style="flex: none; min-height: 44px; padding: 0 14px; border-radius: 12px; background: #2340d8; color: #fff; display: flex; align-items: center; font-size: 15px; font-weight: 700; text-decoration: none">בחר</a>'
            if pick else f'<button type="button" class="star" aria-pressed="{"true" if fav else "false"}" aria-label="מועדף: {name}">{STAR}</button>')
    return f'''      <li style="display: flex; gap: 10px; align-items: center; padding: 10px; border-radius: 16px; border: 1.5px solid #e3e5ea">
        <a href="#Exercise" style="flex: 1; min-width: 0; display: flex; gap: 12px; align-items: center; color: #14161b; text-decoration: none">
          <span style="flex: none; width: 64px; height: 64px; border-radius: 12px; background: #2340d8; display: flex; align-items: center; justify-content: center; overflow: hidden"><img src="{img}" alt="" style="max-width: 58px; max-height: 58px; opacity: {op}"></span>
          <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px">
            <b style="font-size: 16px; font-weight: 700">{name}</b>
            <span style="display: flex; flex-wrap: wrap; gap: 4px">{tags}</span>
            <span style="font-size: 13px; color: #596070">{where} · קושי {DOTS[lvl]}</span>
          </span>
        </a>
        {side}
      </li>'''

def chips(items):
    out = []
    for label, on in items:
        icon = STAR.replace('width="20" height="20"', 'width="16" height="16"').replace('<svg ', '<svg fill="currentColor" ') if label == 'מועדפים' else ''
        out.append(f'<button type="button" class="fchip" aria-pressed="{"true" if on else "false"}">{icon}{label}</button>')
    return '<div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; margin: 0 -16px; padding-inline: 16px; scrollbar-width: none">' + ''.join(out) + '</div>'

SEARCH = '''<label style="display: flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 14px; border-radius: 14px; background: #f3f4f6">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#596070" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
      <input type="search" placeholder="{ph}" aria-label="חיפוש תרגיל" style="flex: 1; min-width: 0; border: 0; background: transparent; font: inherit; font-size: 16px; color: #14161b; outline-offset: 4px">
    </label>'''

ROOT = '<div dir="rtl" style="width: 390px; min-height: 844px; box-sizing: border-box; background: #ffffff; color: #14161b; font-family: Rubik, Arial, sans-serif; display: flex; flex-direction: column">'
UL = '<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px">'

lib = f'''{ROOT}
  <header style="padding: 22px 16px 8px; display: flex; flex-direction: column; gap: 2px">
    <h1 style="margin: 0; font-size: 28px; font-weight: 800">ספרייה</h1>
    <p style="margin: 0; font-size: 14px; color: #596070">48 תרגילים · 3 מועדפים · 1 חסום</p>
  </header>
  <main style="display: flex; flex-direction: column; gap: 12px; padding: 4px 16px 20px">
    {SEARCH.format(ph="חפש תרגיל או שריר")}
    {chips([("מועדפים", False), ("בית", False), ("מכון", False), ("חזה", False), ("גב", False), ("כתפיים", False), ("ידיים", False), ("רגליים", False), ("ליבה", False), ("חסומים", False)])}
    <p style="margin: 0; font-size: 13px; color: #596070">מוצגים 10 לדוגמה. לחיצה על תרגיל פותחת את הדף שלו.</p>
    {UL}
{chr(10).join(row(e) for e in EX)}
    </ul>
  </main>
  %%TABS:Library%%
</div>
'''

fits = [EX[4], ('סקוואט בולגרי', STAND, 'בית · כיסא או ספה', 3, ['ארבע ראשי', 'ישבן'], ['המסטרינג'], False),
        ('סקוואט סומו', STAND, 'בית ומכון · משקל גוף', 1, ['ישבן', 'ארבע ראשי'], ['המסטרינג'], False)]
more = [EX[5], EX[1], EX[7]]
pick = f'''{ROOT}
  <header style="display: flex; align-items: center; gap: 8px; padding: 14px 12px 6px">
    <a href="#Preview" aria-label="סגור" style="width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: #14161b">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </a>
    <div style="display: flex; flex-direction: column">
      <h1 style="margin: 0; font-size: 22px; font-weight: 800">בחר תרגיל מהספרייה</h1>
      <span style="font-size: 14px; color: #3a4252">במקום: סקוואט · אימון בבית</span>
    </div>
  </header>
  <main style="display: flex; flex-direction: column; gap: 12px; padding: 6px 16px 24px">
    {SEARCH.format(ph="חפש בכל הספרייה")}
    {chips([("בית", True), ("ארבע ראשי", True), ("ישבן", True), ("מועדפים", False), ("מכון", False), ("חזה", False), ("גב", False)])}
    <h2 style="margin: 4px 0 0; font-size: 16px; font-weight: 700">הכי מתאימים להחלפה</h2>
    <p style="margin: 0; font-size: 14px; color: #3a4252">אותם שרירים ראשיים, ומתאימים לבית.</p>
    {UL}
{chr(10).join(row(e, True) for e in fits)}
    </ul>
    <h2 style="margin: 8px 0 0; font-size: 16px; font-weight: 700">עוד מהספרייה</h2>
    {UL}
{chr(10).join(row(e, True) for e in more)}
    </ul>
  </main>
</div>
'''
open(os.path.join(HERE, 'src', 'Library.html'), 'w').write(lib)
open(os.path.join(HERE, 'src', 'Pick.html'), 'w').write(pick)
print('ok')
