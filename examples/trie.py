root = {}
count = 1
for word in ['CAR','CAT','CAN','DOG']:
    node = root
    for letter in word:
        if letter not in node:
            node[letter] = {}
            count += 1
        node = node[letter]
    node['$'] = True
print(count)
