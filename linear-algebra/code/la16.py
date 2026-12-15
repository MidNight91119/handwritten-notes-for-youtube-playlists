def derivative(coeffs):
    return [i*a for i, a in enumerate(coeffs)
            if i > 0] + [0]
p = [5, 3, 1]
q = [7, 3, 1]
print(derivative(p))
print(derivative(q))
print(derivative(derivative(p)))
