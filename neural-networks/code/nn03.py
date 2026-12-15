paths = [(0.8, -0.2), (0.1, -0.5), (0.3, -0.2)]
signals = [sum(pair) for pair in paths]
mean = sum(signals) / len(signals)
w = 1.0
print(round(mean, 2))
w += 0.2 * mean
print(round(w, 2))
