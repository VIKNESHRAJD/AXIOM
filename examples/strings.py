s = "RACECAR"
i, j = 0, len(s)-1
while i < j and s[i] == s[j]:
    i += 1
    j -= 1
print(i >= j)
