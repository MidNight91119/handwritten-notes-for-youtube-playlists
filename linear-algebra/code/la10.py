from math import sqrt
def cross(v, w):
    a, b, c = v
    d, e, f = w
    return (b*f-c*e, c*d-a*f, a*e-b*d)
v, w = (1, 2, 0), (0, 1, 3)
n = cross(v, w)
print(n, cross(w, v))
print(round(sqrt(sum(k*k for k in n)), 3))
