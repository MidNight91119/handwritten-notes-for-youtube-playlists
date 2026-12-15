def det(u, v):
    a, c = u
    b, d = v
    return a*d - b*c

u = (1, 1)
v = (2, -1)
print(det(u, v))
print(det(v, u))
print(det(u, (2, 2)))
