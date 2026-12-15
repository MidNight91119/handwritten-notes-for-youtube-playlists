def turn(x, y, z):
    return (z, y, -x)

def size2(p):
    return sum(t*t for t in p)

start = p = (2, 1, 3)
for n in range(1, 5):
    p = turn(*p)
    assert size2(p) == size2(start)
    if n in (1, 2, 4):
        print(n, p)
assert p == start
