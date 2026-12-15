tokens = ["mat", "rug", "sofa", "other"]
prob = [0.60, 0.25, 0.10, 0.05]
for draw in [0.12, 0.73, 0.92]:
    edge = 0
    for word, p in zip(tokens, prob):
        edge += p
        if draw < edge:
            print(word)
            break
