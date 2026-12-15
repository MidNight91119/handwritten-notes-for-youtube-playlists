u, v = (2, 0), (1, 1)
def move(x, y):
    return (u[0]*x + v[0]*y,
            u[1]*x + v[1]*y)

for p in [(1, 0), (0, 1), (-1, 2)]:
    print(move(*p))
