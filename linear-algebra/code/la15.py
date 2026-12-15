from cmath import sqrt
def roots(a, b, c, d):
    m = (a+d)/2
    p = a*d - b*c
    gap = sqrt(m*m - p)
    return m-gap, m+gap
print(roots(8, 2, 4, 6))
print(roots(0, -1, 1, 0))
