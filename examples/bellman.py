# Vertices A through F use indices 0 through 5.
edges = [[0, 1, 4], [0, 2, 2], [1, 2, -3], [1, 3, 5], [2, 3, 4], [2, 4, 6], [3, 4, 1], [3, 5, 5], [4, 5, 2]]
d = [0]+[float('inf')]*5
for _ in range(5):
    for u,v,w in edges:
        d[v] = min(d[v], d[u]+w)
assert all(d[v] <= d[u]+w for u,v,w in edges)
print(d)
