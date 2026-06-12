import sys, os, pathlib, runpy

app_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'app')
os.chdir(app_dir)
sys.path.insert(0, app_dir)

# Windows: /proc doesn't exist — iterdir() is a generator, so the OSError fires
# during iteration not during the call. Use yield from so our try/except wraps
# the actual iteration rather than just the generator construction.
if sys.platform == 'win32':
    _orig_iterdir = pathlib.Path.iterdir
    def _safe_iterdir(self):
        try:
            yield from _orig_iterdir(self)
        except OSError:
            return
    pathlib.Path.iterdir = _safe_iterdir

runpy.run_path('dashboard/server.py', run_name='__main__')
