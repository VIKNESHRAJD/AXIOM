meetings = [(1,4),(3,5),(4,6),(5,9),(7,10)]
last = -1
count = 0
for s,e in sorted(meetings,key=lambda p:p[1]):
    if s >= last:
        count += 1
        last = e
print(count)
