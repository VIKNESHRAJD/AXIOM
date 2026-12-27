a = [8, 3, 7, 2, 6, 4, 9, 1]
def quick(l, r):
    if l >= r:
        return
    k = l
    for i in range(l,r):
        if a[i] <= a[r]:
            a[k], a[i] = a[i], a[k]
            k += 1
    a[k], a[r] = a[r], a[k]
    quick(l,k-1)
    quick(k+1,r)
quick(0,len(a)-1)
print(a)
