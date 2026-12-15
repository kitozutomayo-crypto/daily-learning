import io
import sys
import json
import traceback


def _run(src, data):
    class Capped(io.StringIO):
        def write(self, txt):
            if self.tell() + len(txt) > 16000:
                raise RuntimeError('出力が長すぎます。')
            return super().write(txt)
    out = Capped()
    err = Capped()
    saved = sys.stdin, sys.stdout, sys.stderr
    msg = ''
    try:
        sys.stdin, sys.stdout, sys.stderr = io.StringIO(data), out, err
        exec(compile(src, 'main.py', 'exec'), {'__name__': '__main__'})
    except SystemExit as e:
        if e.code:
            msg = str(e)
    except BaseException as e:
        msg = ''.join(traceback.format_exception(type(e), e, e.__traceback__.tb_next))[-4000:]
    finally:
        sys.stdin, sys.stdout, sys.stderr = saved
    return json.dumps({'output': out.getvalue(), 'error': msg, 'stderr': err.getvalue()})
