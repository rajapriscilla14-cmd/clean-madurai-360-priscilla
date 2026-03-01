import re
import os

html_file = 'index.html'
with open(html_file, 'r', encoding='utf-8') as f:
    html = f.read()

animations = {
    'fa-leaf': 'fa-beat',
    'fa-arrow-right': '', # keep no animation
    'fa-chart-pie': 'fa-spin-pulse',
    'fa-brain': 'fa-beat-fade',
    'fa-triangle-exclamation': 'fa-fade',
    'fa-route': 'fa-beat',
    'fa-medal': 'fa-bounce',
    'fa-search': 'fa-beat-fade',
    'fa-bell': 'fa-shake',
    'fa-plus': 'fa-spin',
    'fa-star': 'fa-spin',
    'fa-arrow-up': 'fa-bounce',
    'fa-arrow-down': 'fa-bounce',
    'fa-truck': 'fa-bounce',
    'fa-clock': 'fa-spin-pulse',
    'fa-users': 'fa-beat-fade',
    'fa-location-dot': 'fa-bounce',
    'fa-coins': 'fa-beat',
    'fa-bus': 'fa-bounce',
    'fa-ticket': 'fa-flip'
}

def replace_icon(match):
    full_class = match.group(1)
    for icon, anim in animations.items():
        if icon in full_class and anim:
            if anim not in full_class:
                return f'<i class="{full_class} {anim}" style="--fa-animation-duration: 2s;">'
    return match.group(0)

html = re.sub(r'<i class="([^"]+fa-solid[^"]+)">', replace_icon, html)

# Replace the avatar IMG specifically
html = re.sub(
    r'<img src="https://i.pravatar.cc/150\?img=11" alt="User Profile" class="avatar">', 
    r'<div class="avatar"><i class="fa-solid fa-user-shield fa-beat"></i></div>', 
    html
)

with open(html_file, 'w', encoding='utf-8') as f:
    f.write(html)
    
js_file = 'app.js'
with open(js_file, 'r', encoding='utf-8') as f:
    js = f.read()

def replace_icon_js(match):
    full_class = match.group(1)
    for icon, anim in animations.items():
        if icon in full_class and anim:
            if anim not in full_class:
                # Add inline style for JS string literal compatibility
                return f'<i class=\\"{full_class} {anim}\\" style=\\"--fa-animation-duration: 2s;\\">'
    return match.group(0)

def replace_icon_js_single(match):
    full_class = match.group(1)
    for icon, anim in animations.items():
        if icon in full_class and anim:
            if anim not in full_class:
                return f'<i class="{full_class} {anim}" style="--fa-animation-duration: 2s;">'
    return match.group(0)

# JS has both escaped and unescaped quotes depending on template literals
js = re.sub(r'<i class=\\"([^"]+fa-solid[^"]+)\\">', replace_icon_js, js)
js = re.sub(r'<i class="([^"]+fa-solid[^"]+)">', replace_icon_js_single, js)

js = re.sub(
    r'<img src="https://i.pravatar.cc/150\?img=33" class="avatar" style="border-radius:50%">', 
    r'<div class="avatar" style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:rgba(0, 240, 255, 0.1);color:var(--accent-primary);border:2px solid var(--accent-primary);border-radius:50%;"><i class="fa-solid fa-user-astronaut fa-beat"></i></div>', 
    js
)

js = re.sub(
    r'<img src="https://i.pravatar.cc/150\?img=60" class="avatar" style="border-radius:50%">', 
    r'<div class="avatar" style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:rgba(0, 240, 255, 0.1);color:var(--accent-primary);border:2px solid var(--accent-primary);border-radius:50%;"><i class="fa-solid fa-user-ninja fa-bounce"></i></div>', 
    js
)

with open(js_file, 'w', encoding='utf-8') as f:
    f.write(js)
print("done")
