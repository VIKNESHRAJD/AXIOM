a = [8, 3, 7, 2, 6, 4, 9, 1]
for i in range(len(a)-1):
    k = i
    for j in range(i+1,len(a)):
        if a[j]<a[k]:
            k = j
    a[k],a[i] = a[i],a[k]
print(a)
