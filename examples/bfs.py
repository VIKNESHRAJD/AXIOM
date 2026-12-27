# Vertices A through F use indices 0 through 5.
edges = [[0, 1, 4], [0, 2, 2], [1, 2, 1], [1, 3, 5], [2, 3, 8], [2, 4, 10], [3, 4, 2], [3, 5, 6], [4, 5, 3]]
adj = [[] for _ in range(6)]
for u,v,w in edges:
    adj[u].append((v,w))
    adj[v].append((u,w))
from collections import deque
q, seen = deque([0]), {0}
while q:
    u = q.popleft()
    print(u)
    for v, _ in adj[u]:
        if v not in seen:
            seen.add(v)
            q.append(v)
