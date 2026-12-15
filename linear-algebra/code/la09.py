u = (0.6, 0.8)
w = (5, 0)
def dot(a, b):
    return a[0]*b[0] + a[1]*b[1]
k = dot(w, u)
foot = tuple(k*x for x in u)
r = tuple(w[i]-foot[i] for i in range(2))
print(k, tuple(round(x, 2) for x in foot))
print(round(dot(r, u), 8) == 0)
