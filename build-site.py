#!/usr/bin/env python3
"""Builds the public website into lucastang.dev/riceology/ : index.html (landing), play.html (the launcher), plus changelog."""
import json,os,shutil
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.abspath(os.path.join(HERE,"../lucastang.dev/riceology"))
mod=open(os.path.join(HERE,"web-src/account-ui.js"),encoding="utf-8").read()
cl=json.load(open(os.path.join(HERE,"changelog.json"),encoding="utf-8"))
t=open(os.path.join(HERE,"web-src/site.template.html"),encoding="utf-8").read()
t=t.replace("/*ACCT*/",mod).replace("/*CHANGELOG*/[]",json.dumps(cl,ensure_ascii=False))
open(os.path.join(OUT,"index.html"),"w",encoding="utf-8").write(t)
shutil.copyfile(os.path.join(HERE,"launcher.html"),os.path.join(OUT,"play.html"))
print("site built:",os.listdir(OUT))
