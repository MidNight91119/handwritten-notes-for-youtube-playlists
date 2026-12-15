def loss(x):
    return x*x + 2*x

x, h = 3.0, 1e-5
g = 0.0
g += 2*x
g += 2
fd = (loss(x+h) - loss(x-h)) / (2*h)
print(g, round(fd, 4))
print(loss(x - 0.25*g))
