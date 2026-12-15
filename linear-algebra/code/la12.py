def det(a, b):
    return a[0]*b[1] - a[1]*b[0]
a, b = (2, 0), (1, 1)
r = (5, -1)
D = det(a, b)
if D == 0:
    print("No unique solution")
else:
    x = det(r, b)/D
    y = det(a, r)/D
    print(x, y)
    print(2*x + y, y)
