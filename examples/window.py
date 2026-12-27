a = [3, 7, 1, 4, 9, 2, 8, 5]
k = 3
best = total = sum(a[:k])
for i in range(k, len(a)):
    total += a[i] - a[i-k]
    best = max(total, best)
print(best)
