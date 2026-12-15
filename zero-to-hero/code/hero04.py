from statistics import mean, stdev
x = [2, 4, 6]
mu, sd = mean(x), stdev(x)
print([(v-mu)/sd for v in x])
def apply(v, m, s):
    return 2 * (v-m)/s + 1
print(apply(4, mu, sd))
print(apply(4, 3, 2))
