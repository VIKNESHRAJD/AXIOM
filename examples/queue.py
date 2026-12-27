a = [8, 3, 7, 2, 6, 4, 9, 1]
from collections import deque
q = deque(a)
while q:
    print(q.popleft())
