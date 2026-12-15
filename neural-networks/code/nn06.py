from math import exp
scores = [2, 1, 0]
for t in [0.5, 1, 2]:
    peak = max(scores)
    raw = [exp((z-peak)/t) for z in scores]
    total = sum(raw)
    print([round(100*v/total, 1) for v in raw])
