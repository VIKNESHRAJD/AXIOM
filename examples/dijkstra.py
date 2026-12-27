# Vertices A through F use indices 0 through 5.
edges = [[0, 1, 4], [0, 2, 2], [1, 2, 1], [1, 3, 5], [2, 3, 8], [2, 4, 10], [3, 4, 2], [3, 5, 6], [4, 5, 3]]
adj = [[] for _ in range(6)]
for u,v,w in edges:
    adj[u].append((v,w))
    adj[v].append((u,w))
d = [0]+[float('inf')]*5
pending = set(range(6))
while pending:
    u = min(pending, key=lambda i:d[i])
    pending.remove(u)
    for v,w in adj[u]:
        d[v] = min(d[v],d[u]+w)
print(d)
