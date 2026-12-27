# Vertices A through F use indices 0 through 5.
edges = [[0, 1, 4], [0, 2, 2], [1, 2, 1], [1, 3, 5], [2, 3, 8], [2, 4, 10], [3, 4, 2], [3, 5, 6], [4, 5, 3]]
parent = list(range(6))
def root(u):
    while parent[u] != u:
        parent[u] = parent[parent[u]]
        u = parent[u]
    return u
cost = 0
for u,v,w in sorted(edges,key=lambda e:e[2]):
    x,y = root(u),root(v)
    if x != y:
        parent[x] = y
        cost += w
print(cost)
