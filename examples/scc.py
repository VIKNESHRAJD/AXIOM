# Vertices A through F use indices 0 through 5.
edges = [[0, 1], [1, 2], [2, 0], [1, 3], [2, 4], [3, 4], [4, 5], [5, 3]]
seen, order = set(), []
def visit(u, rev):
    seen.add(u)
    if rev:
        print(u)
    for a,b in edges:
        x,y = (b,a) if rev else (a,b)
        if x == u and y not in seen:
            visit(y,rev)
    if not rev:
        order.append(u)
for u in range(6):
    if u not in seen:
        visit(u,False)
seen.clear()
for u in reversed(order):
    if u not in seen:
        print('Group')
        visit(u,True)
