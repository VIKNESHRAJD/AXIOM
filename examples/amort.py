work,capacity = 0,1
for i in range(1,7):
    if i>capacity:
        work += capacity
        capacity *= 2
    work += 1
print(work)
