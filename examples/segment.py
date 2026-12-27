a = [3, 7, 1, 4, 9, 2, 8, 5]
n = len(a)
tree = [0]*n + a
for i in range(n-1,0,-1):
    tree[i] = tree[2*i]+tree[2*i+1]
l,r = n+2,n+6  # half-open
total = 0
while l < r:
    if l%2:
        total += tree[l]
        l += 1
    if r%2:
        r -= 1
        total += tree[r]
    l //= 2
    r //= 2
print(total)
