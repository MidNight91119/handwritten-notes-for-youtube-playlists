w = 4.0
rate = 0.25
for _ in range(3):
    cost = (w - 2)**2
    slope = 2 * (w - 2)
    print(w, cost)
    w -= rate * slope
