a = [3, 7, 1, 4, 9, 2, 8, 5]
p = [0]
for x in a:
    p.append(p[-1]+x)
left, right = 2, 5
print(p[right+1]-p[left])
