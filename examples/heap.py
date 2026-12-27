a = [6, 3, 8, 2, 5, 7, 9]
heap = []
for x in a:
    heap.append(x)
    j = len(heap)-1
    while j:
        p = (j-1)//2
        if heap[p] >= heap[j]:
            break
        heap[p], heap[j] = heap[j], heap[p]
        j = p
print(heap)
