def write(first, last):
    h = max(0, first + last - 1)
    e = (first, last, 0)
    column = (0, 0, 1)
    return tuple(x + h*y for x, y in zip(e, column))

cases = [(0, 0), (1, 0), (0, 1), (1, 1)]
print([write(a, b)[2] for a, b in cases])
print(write(1, 1))
