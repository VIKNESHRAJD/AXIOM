a = [8, 3, 7, 2, 6, 4, 9, 1]
m = len(a)+1
slots = [None]*m
for x in a:
    i = x % m
    while slots[i] not in (None, x):
        i = (i+1) % m
    slots[i] = x
print(slots)
