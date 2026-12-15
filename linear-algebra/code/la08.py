def A(x, y):
    return (x, y, x + y)

def P(x, y, z):
    return (x, y)

pair = (2, 1)
point = (2, 1, 5)
print(P(*A(*pair)))
print(A(*P(*point)))
assert P(*A(*pair)) == pair
