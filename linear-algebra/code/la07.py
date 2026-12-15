def B(x, y):
    s = x + 2*y
    return (s, s)

for t in (0, 1, 2):
    p = (2 - 2*t, t)
    print(p, B(*p))
    assert B(*p) == (2, 2)
