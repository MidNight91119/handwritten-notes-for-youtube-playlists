def apply(x, y):
    return 3*x + y, 2*y
print(apply(1, 0), apply(-1, 1))
n = 4
v = (0, 1)
for _ in range(n):
    v = apply(*v)
print(v)
print((3**n - 2**n, 2**n))
