a = [8, 3, 7, 2, 6, 4, 9, 1]
def merge_sort(a):
    if len(a) < 2:
        return a
    m = len(a)//2
    l = merge_sort(a[:m])
    r = merge_sort(a[m:])
    i = j = 0
    out = []
    while i < len(l) and j < len(r):
        if l[i] <= r[j]:
            out.append(l[i])
            i += 1
        else:
            out.append(r[j])
            j += 1
    return out + l[i:] + r[j:]
print(merge_sort(a))
