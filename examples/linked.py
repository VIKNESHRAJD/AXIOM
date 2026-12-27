a = [8, 3, 7, 2, 6, 4, 9, 1]
class Node:
    def __init__(self, x, nxt):
        self.x = x
        self.next = nxt

head = None
for x in reversed(a):
    head = Node(x, head)
prev = None
while head:
    nxt = head.next
    head.next = prev
    prev, head = head, nxt
while prev:
    print(prev.x)
    prev = prev.next
