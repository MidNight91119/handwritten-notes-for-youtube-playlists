from math import exp
weights = [-1]*3 + [2]*3 + [-1]*3
def detect(pixels):
    pairs = zip(weights, pixels)
    z = sum(w*x for w, x in pairs) - 3
    return round(1 / (1 + exp(-z)), 3)

thin = [0]*3 + [1]*3 + [0]*3
print(detect(thin), detect([1]*9))
