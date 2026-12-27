a = [6, 3, 8, 2, 5, 7, 9]
# Each value maps to its two child keys.
tree = {}
root = a[0]
for x in a:
    k = root
    while k in tree and k != x:
        side = int(x > k)
        if tree[k][side] is None:
            tree[k][side] = x
        k = tree[k][side]
    tree.setdefault(k,[None,None])

def visit(k):
    if k is None:
        return
    visit(tree[k][0])
    print(k)
    visit(tree[k][1])
visit(root)
