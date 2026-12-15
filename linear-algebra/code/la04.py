def R(x, y):
    return (-y, x)

def S(x, y):
    return (x + y, y)

for p in [(1, 0), (0, 1), (2, 1)]:
    print(S(*R(*p)), R(*S(*p)))
