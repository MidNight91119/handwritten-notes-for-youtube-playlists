u, c = 2, 5
for scale in (0, 1, 2):
    guided = u + scale * (c - u)
    print(scale, guided)
