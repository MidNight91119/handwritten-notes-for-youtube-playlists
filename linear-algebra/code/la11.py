def F(u):
    x, y, z = u
    # Columns u, (1,2,0), (0,1,3)
    return x*(2*3) - (3*y - z)
basis = [(1,0,0), (0,1,0), (0,0,1)]
p = tuple(F(e) for e in basis)
u = (2, 1, -1)
print(p)
print(F(u), sum(i*j for i,j in zip(p,u)))
