u, v = (2, 0), (1, 1)
def add(a, b):
    return (a[0] + b[0], a[1] + b[1])

def scale(k, a):
    return (k * a[0], k * a[1])

print(add(u, v))
print(add(u, scale(-1, v)))
