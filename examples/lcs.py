x,y = 'AXIOM','ATOM'
dp = [[0]*(len(y)+1) for _ in range(len(x)+1)]
for i,c in enumerate(x,1):
    for j,d in enumerate(y,1):
        dp[i][j] = (dp[i-1][j-1]+1 if c==d
                    else max(dp[i-1][j],dp[i][j-1]))
print(dp[-1][-1])
