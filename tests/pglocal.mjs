// Настоящий Postgres на этом компьютере (PGlite) с тем же адресом, что у Supabase: /rest/v1/rpc/<функция>.
// Нужен только тестам. PGLITE=папка с node_modules/@electric-sql/pglite
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import http from 'node:http';
import fs from 'node:fs';

export async function openDb(dir) {
  const lib = createRequire((process.env.PGLITE || 'D:/Claude/tools/pglite') + '/x.js').resolve('@electric-sql/pglite');
  const { PGlite } = await import(pathToFileURL(lib).href);
  const db = new PGlite(dir);
  await db.waitReady;
  const has = await db.query("select 1 from pg_tables where schemaname = 'public' and tablename = 'users'");
  if (!has.rows.length) {
    await db.exec('create role anon; create role authenticated; create role service_role bypassrls;');
    const files = fs.readdirSync('db').filter((x) => x.endsWith('.sql')).sort();
    for (const f of files) await db.exec(fs.readFileSync('db/' + f, 'utf8'));
  }
  return db;
}

export function serve(db, port, key) {
  const ctl = { down: false, calls: 0 };
  ctl.srv = http.createServer((q, r) => {
    let body = '';
    q.on('data', (d) => (body += d));
    q.on('end', async () => {
      const end = (code, o) => {
        r.writeHead(code, { 'content-type': 'application/json' });
        r.end(JSON.stringify(o));
      };
      if (ctl.down) return q.socket.destroy();
      if (q.headers.apikey !== key) return end(401, { message: 'bad key' });
      ctl.calls++;
      const fn = /^\/rest\/v1\/rpc\/(game_\w+)$/.exec(q.url)?.[1];
      if (!fn) return end(404, {});
      const args = JSON.parse(body || '{}'), names = Object.keys(args);
      const list = names.map((k, i) => k + ' => $' + (i + 1)).join(', ');
      try {
        const x = await db.query('select public.' + fn + '(' + list + ') as v', names.map((k) => args[k]));
        end(200, x.rows[0].v);
      } catch (e) {
        end(400, { message: e.message });
      }
    });
  });
  ctl.srv.listen(port);
  return ctl;
}
