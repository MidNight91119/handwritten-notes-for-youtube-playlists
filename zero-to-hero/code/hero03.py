from math import tanh
E = [(0, 0), (1, -1), (0.5, 2)]
def hidden(ids):
    x = [z for i in ids for z in E[i]]
    return tanh(x[2] - x[4])
for ids in [(0, 1, 2), (0, 2, 1)]:
    print(round(hidden(ids), 3))
