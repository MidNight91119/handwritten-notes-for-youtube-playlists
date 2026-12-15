from math import exp
scores = [2, 1, 0]
values = [2, 4, 9]
for visible in (1, 2, 3):
    raw = [exp(s) if i < visible else 0
           for i, s in enumerate(scores)]
    weights = [x/sum(raw) for x in raw]
    pairs = zip(weights, values)
    mixed = sum(w*v for w, v in pairs)
    print(visible, round(mixed, 3))
