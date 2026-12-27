# Vertices A through F use indices 0 through 5.
edges = [[0, 1, 4], [0, 2, 2], [1, 2, 1], [1, 3, 5], [2, 3, 8], [2, 4, 10], [3, 4, 2], [3, 5, 6], [4, 5, 3]]
d = [[float('inf')]*6 for i in range(6)]
for i in range(6):
    d[i][i] = 0
for u,v,w in edges:
    d[u][v] = d[v][u] = w
for k in range(6):
    for i in range(6):
        for j in range(6):
            d[i][j] = min(d[i][j], d[i][k]+d[k][j])
for row in d:
    print(row)
