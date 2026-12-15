"""Optional offline verification of the 14 bundled, author-written Python snippets."""
from pathlib import Path
import json
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
source = "import {codeChecks} from './src/data/codeChecks.js';console.log(JSON.stringify(codeChecks))"
checks = json.loads(subprocess.check_output(
    ['node', '--input-type=module', '-e', source], cwd=root
))
for item in checks:
    snippet = item['code'] + '\n' + item.get('probe', '')
    run = subprocess.run(
        [sys.executable, '-I', '-X', 'utf8', '-c', snippet],
        capture_output=True, encoding='utf-8', timeout=3,
    )
    if 'error' in item:
        assert run.returncode and item['error'] in run.stderr, item['id']
    else:
        assert not run.returncode and run.stdout.strip() == item['output'], item['id']
    print(item['id'], 'OK')
