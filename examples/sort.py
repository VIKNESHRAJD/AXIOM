a = [8, 3, 7, 2, 6, 4, 9, 1]
for end in range(len(a)-1, 0, -1):
    for j in range(end):
        if a[j] > a[j+1]:
            a[j], a[j+1] = a[j+1], a[j]
print(a)
