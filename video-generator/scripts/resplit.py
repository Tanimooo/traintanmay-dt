"""resplit.py mXX <hash> <beat>[,<beat>] : re-speak one paragraph in parts, starting a new part at each beat number (0-based).
For the rare paragraph where a comma pause was longer than the pause between two beats, so the cut landed a phrase late."""
import sys,json,tts
id,h,at=sys.argv[1:4];tts.init()
g=[g for g in json.load(open(f'{tts.H}/runs/final/{id}/flow.json'))['groups'] if h in g['beats'][0]['out']][0];k=[0,*map(int,at.split(',')),len(g['beats'])]
for a,b in zip(k,k[1:]):tts.speak({**g,'beats':g['beats'][a:b]})
