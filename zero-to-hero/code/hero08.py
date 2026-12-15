from collections import Counter
answers = [36, 36, 40]
votes = Counter(answers)
print(votes.most_common(1)[0][0])
def passes(value):
    return value == 3*12 + 4
print([v for v in answers if passes(v)])
