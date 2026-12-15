def coords(x, y):
    return ((x - y) / 2, y)

def rebuild(a, b):
    return (2*a + b, b)

target = (1, 3)
weights = coords(*target)
print(weights)
print(rebuild(*weights))
