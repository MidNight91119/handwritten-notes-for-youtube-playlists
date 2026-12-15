from math import exp, log
z = [log(2), log(5), log(3)]
def loss(v):
    return log(sum(map(exp, v))) - v[1]
def probe(h):
    return loss([z[0], z[1]+h, z[2]])
h = 1e-5
fd = (probe(h) - probe(-h)) / (2*h)
print(round(fd, 5))
print(5/10 - 1)
