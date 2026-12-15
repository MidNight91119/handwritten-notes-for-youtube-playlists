def turn(u, v):
    x, y = u + v, v
    x, y = -y, x
    return x - y, y
u, v = 1, 2
print(turn(u, v))
print((-u - 2*v, u + v))
for _ in range(4):
    u, v = turn(u, v)
print((u, v))
