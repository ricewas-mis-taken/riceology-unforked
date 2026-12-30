#!/usr/bin/env python3
"""Re-inlines web-src/account-ui.js and changelog.json into launcher.html (between the marked blocks)."""
import json,re
p="launcher.html"; s=open(p,encoding="utf-8").read()
mod=open("web-src/account-ui.js",encoding="utf-8").read()
s=re.sub(r"/\*ACCT-BEGIN\*/.*?/\*ACCT-END\*/","/*ACCT-BEGIN*/\n"+mod.replace("\\","\\\\")+"\n/*ACCT-END*/",s,flags=re.S).replace("\\\\","\\") if False else s
i=s.index("/*ACCT-BEGIN*/"); j=s.index("/*ACCT-END*/")+len("/*ACCT-END*/")
s=s[:i]+"/*ACCT-BEGIN*/\n"+mod+"\n/*ACCT-END*/"+s[j:]
cl=json.load(open("changelog.json",encoding="utf-8"))
s=re.sub(r"const CHANGELOG = \[.*?\];\n","const CHANGELOG = "+json.dumps(cl,ensure_ascii=False).replace("\\","\\\\")+";\n",s,count=1,flags=re.S)
open(p,"w",encoding="utf-8").write(s); print("launcher updated")
