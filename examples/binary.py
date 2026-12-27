a = [8, 3, 7, 2, 6, 4, 9, 1]
a.sort()
key = 9
lo, hi = 0, len(a)-1
while lo <= hi:
    mid = (lo+hi)//2
    if a[mid] == key:
        print(mid)
        break
    if a[mid] < key:
        lo = mid+1
    else:
        hi = mid-1
else:
    print(-1)
