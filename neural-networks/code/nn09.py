from math import log2
actual = [1/8, 1/8, 1/4, 1/2]
model = [1/2, 1/4, 1/8, 1/8]

def cost(p, q):
    return -sum(x*log2(y) for x, y in zip(p, q))

cross = cost(actual, model)
entropy = cost(actual, actual)
print(cross, entropy, cross - entropy)
