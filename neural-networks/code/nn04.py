from math import exp
x, b, y = 0.8, -0.4, 1
def loss(w):
    a = 1 / (1 + exp(-(w*x + b)))
    return (a - y)**2

w, h = 0.5, 0.0001
a = 1 / (1 + exp(-(w*x + b)))
analytic = 2*(a-y) * a*(1-a) * x
numeric = (loss(w+h) - loss(w-h)) / (2*h)
print(round(analytic, 5))
print(round(numeric, 5))
