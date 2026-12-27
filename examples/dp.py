ways = [1,1]
for i in range(2,7):
    ways.append(ways[i-1]+ways[i-2])
print(ways[6])
