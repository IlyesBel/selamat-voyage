// Loopback fixture for audit-measurement.py. Never start against customer infrastructure.
const http = require('node:http');
const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync(':memory:');
db.exec('CREATE TABLE saved (id TEXT PRIMARY KEY)');
process.env.LEADS_ENDPOINT = 'http://sandbox.invalid/save';
process.env.LEADS_TOKEN = 'sandbox';
for (const k of ['DISCORD_WEBHOOK_URL','SUPPORT_BOT_TOKEN','SUPPORT_CHAT_ID','SUPPORT_THREAD_ID','POSTHOG_PROJECT_TOKEN']) delete process.env[k];
const realFetch = global.fetch;
let failOnce = true;
global.fetch = async (url,opts) => {
  if (url === process.env.LEADS_ENDPOINT) {
    if (failOnce) { failOnce = false; return Response.json({ok:false},{status:503}); }
    const id = JSON.parse(opts.body).requestId;
    const created = db.prepare('INSERT OR IGNORE INTO saved VALUES (?)').run(id).changes === 1;
    return Response.json({ok:!!db.prepare('SELECT id FROM saved WHERE id=?').get(id),created});
  }
  if (url !== 'https://eu.i.posthog.com/i/v1/analytics/events') throw Error('network blocked');
  const [e] = JSON.parse(opts.body).batch;
  if (e.properties.test_traffic !== true || e.properties.campaign_source !== 'qa' || e.options.process_person_profile !== false) throw Error('not QA');
  if (process.argv.includes('--qa-ingest')) return realFetch(url,{...opts,redirect:'error'});
  return Response.json({results:{[e.uuid]:{result:'ok'}}});
};
const handlers = {'/api/measurement/':require('../api/measurement'),'/api/lead/':require('../api/lead')};
const server = http.createServer(async(req,res) => {
  if (!Object.hasOwn(handlers,req.url)) { res.writeHead(404).end(); return; }
  let raw=''; for await (const chunk of req) raw+=chunk;
  req.body=JSON.parse(raw); res.status=n=>{res.statusCode=n;return res}; res.json=x=>res.end(JSON.stringify(x));
  await handlers[req.url](req,res);
});
server.listen(0,'127.0.0.1',()=>console.log(server.address().port));
