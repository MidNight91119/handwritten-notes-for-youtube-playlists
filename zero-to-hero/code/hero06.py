x = list(range(1, 9))
while len(x) > 1:
    assert len(x) % 2 == 0
    x = [a+b for a, b in zip(x[::2], x[1::2])]
    print(x)
