a = [8, 3, 7, 2, 6, 4, 9, 1]
for i in range(1,len(a)):
    j = i
    while j and a[j] < a[j-1]:
        a[j],a[j-1] = a[j-1],a[j]
        j -= 1
print(a)
