from math import exp
scores = [2, 1, 0]
raw = [exp(s) for s in scores]
shares = [r/sum(raw) for r in raw]
values = [(1, 0), (0, 1), (0, 0)]
result = []
for old, axis in zip([1, 2], zip(*values)):
    pairs = zip(shares, axis)
    delta = sum(p*v for p, v in pairs)
    result.append(round(old + delta, 3))
print(result)
