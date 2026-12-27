a = [8, 3, 7, 2, 6, 4, 9, 1]
a.sort()
i, j = 0, len(a)-1
while i < j:
    s = a[i] + a[j]
    if s == 9:
        print(i, j)
        break
    if s < 9:
        i += 1
    else:
        j -= 1
