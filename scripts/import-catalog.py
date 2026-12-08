"""Import the 35 original prompts without rewriting their content."""
import json
import re
import sys
from pathlib import Path
source = Path(sys.argv[1] if len(sys.argv)>1 else '/workspace/UI分享站-首批组件设计.md').read_text()
items=[]
pattern=r'^### ([^\n]+?)（`([^`]+)`）\n(.*?)(?=\n### |\n## |\Z)'
for match in re.finditer(pattern,source,re.S|re.M):
    name,id,body=match.groups()
    items.append(dict(id=id,name=name,category=re.search(r'- 分类：(.+)',body)[1],tags=re.search(r'- 标签：(.+)',body)[1].split(', '),description=re.search(r'- 视觉与交互：(.+)',body)[1],prompt=body.split('#### 复制用提示词\n\n')[1].strip()))
assert len(items)==35 and len({item['id'] for item in items})==35
assert all('\n' not in item['name'] for item in items)
Path('src/data/catalog.json').write_text(json.dumps(items,ensure_ascii=False,indent=2)+'\n')
print('Imported 35 component definitions and verbatim prompts.')
