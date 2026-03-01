import os

def find_git():
    search_paths = [
        "C:\\Program Files",
        "C:\\Program Files (x86)",
        os.path.expanduser("~\\AppData\\Local\\Programs"),
        "C:\\"
    ]
    
    for base_path in search_paths:
        if not os.path.exists(base_path):
            continue
        print(f"Searching in {base_path}...")
        for root, dirs, files in os.walk(base_path):
            if 'git.exe' in files:
                full_path = os.path.join(root, 'git.exe')
                # We want the one in a 'cmd' or 'bin' folder usually
                if 'cmd' in full_path.lower() or 'bin' in full_path.lower():
                    print(f"FOUND: {full_path}")
                    return full_path
            # Limit depth for the root C:\ search to avoid eternity
            if base_path == "C:\\" and root.count(os.sep) > 2:
                dirs[:] = [] 
    return None

git_path = find_git()
if not git_path:
    print("Git not found.")
