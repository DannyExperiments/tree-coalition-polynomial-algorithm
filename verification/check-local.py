"""Independently check the local transition against the original definitions."""
from itertools import combinations, product
import json

def direct(k, own, parent, lists):
    for children in product(*lists):
        if parent is None and 0 in children:
            continue
        seen = set(children)
        if parent is not None:
            seen.add(parent)
        if all(seen & {0,i} and
               (own in {0,i} or seen - {0,i})
               for i in range(1,k+1)):
            return True
    return False

def matching(k, own, parent, lists):
    positive = tuple(range(1,k+1))
    if parent is None:
        lists = [tuple(c for c in row if c) for row in lists]
    if any(not row for row in lists):
        return False
    choices = [positive]
    if parent is not None:
        choices.extend([(0,)] if not own else
                       [(0,own)] + [(0,i,j) for i,j in combinations(positive,2)])
    for req in choices:
        reachable = {0}
        for c in req:
            if c == parent:
                continue
            reachable = {mask | (1<<i) for mask in reachable
                         for i,row in enumerate(lists)
                         if not (mask>>i)&1 and c in row}
        if reachable:
            return True
    return False

def run():
    counts = []
    for k, max_children in [(2,4),(3,4),(4,3)]:
        colors=tuple(range(k+1))
        options=[tuple(c for c in colors if (mask>>c)&1)
                 for mask in range(1<<(k+1))]
        count=0
        for deg in range(max_children+1):
            for lists in product(options, repeat=deg):
                for own,parent in product(colors, (None,)+colors):
                    assert direct(k,own,parent,lists)==matching(k,own,parent,lists), (k,own,parent,lists)
                    count+=1
        counts.append({"positive_colors":k,"max_children":max_children,"instances":count})
    return {"cases":counts,"total":sum(x["instances"] for x in counts),"mismatches":0}

if __name__=="__main__":
    print(json.dumps(run(),indent=2))

