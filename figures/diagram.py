from math import cos, sin, pi
from itertools import product
title='Match required colors to children'
subtitle='Q4411'
formula='One child supplies one color'
alt='The left row lists three distinct required colors. The right row lists three children. Dull edges indicate feasible assignments and green edges show a full matching. A child cannot satisfy two required colors at once.'
notes=['The left row lists three distinct required', 'colors. The right row lists three children.', 'Dull edges indicate feasible assignments and', 'green edges show a full matching. A child', 'cannot satisfy two required colors at once.']
lines=[]
dots=[]
labels=[]
colors = [(-.92,-.12,.65),(-.92,-.12,0),(-.92,-.12,-.65)]
children = [(.92,.12,.65),(.92,.12,0),(.92,.12,-.65)]
for i,j in [(0,0),(0,1),(1,1),(1,2),(2,0),(2,2)]:
    lines.append(("curve" if i==j else "grid",[colors[i],children[j]]))
for i,(a,b) in enumerate(zip(colors,children),1):
    dots.extend([("focus",a),("open",b)])
    labels.extend([(f"c{i}",a,-19,-15),(f"u{i}",b,7,-15)])
