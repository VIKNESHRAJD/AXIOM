s,p = 'ABABABC','ABABC'
pi = [0]*len(p)
def advance(j,c):
    while j and p[j]!=c:
        j = pi[j-1]
    return j + int(p[j]==c)
for i in range(1,len(p)):
    pi[i] = advance(pi[i-1],p[i])
j = 0
for i,c in enumerate(s):
    j = advance(j,c)
    if j==len(p):
        print(i-j+1)
        break
else:
    print(-1)
