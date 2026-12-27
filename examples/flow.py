# Vertices A through F use indices 0 through 5.
edges = [[0, 1, 4], [0, 2, 2], [1, 2, 1], [1, 3, 5], [2, 3, 8], [2, 4, 10], [3, 4, 2], [3, 5, 6], [4, 5, 3]]
from collections import deque
r = [[0]*6 for _ in range(6)]
for u,v,c in edges:
    r[u][v] = c
flow = 0
while True:
    pred = [0]+[-1]*5
    q = deque([0])
    while q:
        u = q.popleft()
        for v,c in enumerate(r[u]):
            if c and pred[v]<0:
                pred[v]=u
                q.append(v)
    if pred[5]<0:
        break
    x,b = 5,float('inf')
    while x:
        b = min(b,r[pred[x]][x])
        x = pred[x]
    x = 5
    while x:
        r[pred[x]][x] -= b
        r[x][pred[x]] += b
        x = pred[x]
    flow += b
print(flow)
