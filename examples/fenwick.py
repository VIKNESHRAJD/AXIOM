a = [3, 7, 1, 4, 9, 2, 8, 5]
bit = [0]*(len(a)+1)
for i,x in enumerate(a,1):
    while i < len(bit):
        bit[i] += x
        i += i & -i
def prefix(i):
    total = 0
    while i:
        total += bit[i]
        i -= i & -i
    return total
print(prefix(6)-prefix(2))
