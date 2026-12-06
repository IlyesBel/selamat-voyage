"""Read QA evidence only. PH = PostHog personal key; argument = audit journey UUID."""
import json, os, sys, uuid
from urllib.request import Request, urlopen
journey = str(uuid.UUID(sys.argv[1]))
sql = f"SELECT event, properties.step, properties.position, count() FROM events WHERE distinct_id='{journey}' AND properties.test_traffic=true GROUP BY 1,2,3 ORDER BY 1,2,3"
req = Request('https://eu.posthog.com/api/projects/284753/query/',data=json.dumps({'query':{'kind':'HogQLQuery','query':sql}}).encode(),headers={'Authorization':'Bearer '+os.environ['PH'],'Content-Type':'application/json'})
print(json.load(urlopen(req))['results'])
