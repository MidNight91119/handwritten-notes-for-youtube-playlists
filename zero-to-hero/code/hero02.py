from math import log
abc = ".ab"
row = dict.fromkeys(abc, 1)
for name in ("a", "ab"):
    s = "." + name + "."
    for x, y in zip(s, s[1:]):
        if x == "a":
            row[y] += 1
p = [n/sum(row.values()) for n in row.values()]
print(p)
print(round(-log(p[1]), 3))
