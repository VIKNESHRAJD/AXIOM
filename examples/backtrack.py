a = [8, 3, 7, 2, 6, 4, 9, 1]
def subset(i, goal):
    if goal == 0:
        return True
    if i == len(a) or goal < 0:
        return False
    return subset(i+1, goal-a[i]) or subset(i+1, goal)
print(subset(0,9))
