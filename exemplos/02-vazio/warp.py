# maps new-voice time <-> old story time, piecewise linear through phrase starts/ends
import json, numpy as np, os
D = os.path.dirname(os.path.abspath(__file__))
_o = json.load(open(f'{D}/work/phrases_old.json')); _n = json.load(open(f'{D}/work/phrases_new.json'))
OLD = [0.0]; NEW = [0.0]
for a, b in zip(_o, _n):
    for k in ('start', 'end'):
        if a[k] > OLD[-1] + 1e-3 and b[k] > NEW[-1] + 1e-3: OLD.append(a[k]); NEW.append(b[k])
OLD.append(60.42); NEW.append(64.90)
OLD = np.array(OLD); NEW = np.array(NEW)
N_NEW = round(64.90 * 30)
def story_frame(fnew):  # new video frame -> old story frame (float)
    return float(np.interp(fnew / 30, NEW, OLD) * 30)
def new_time(fold):     # old story frame -> new seconds
    return float(np.interp(fold / 30, OLD, NEW))
