import { db, ensureTable, isAdmin } from './_db.js';

const ID = 'main';

function valid(b) {
  return (
    b && typeof b === 'object' &&
    Array.isArray(b.roster) && b.roster.length <= 500 &&
    b.roster.every(p => p && typeof p.id === 'string' && typeof p.name === 'string' &&
      p.name.length <= 40 && Array.isArray(p.pos) && p.pos.length === 3) &&
    typeof b.teams === 'number' && b.teams >= 2 && b.teams <= 10
  );
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const sql = db();
    await ensureTable(sql);

    if (req.method === 'GET') {
      const rows = await sql`select data from app_state where id = ${ID}`;
      return res.status(200).json({ state: rows[0] ? rows[0].data : null });
    }

    if (req.method === 'PUT') {
      if (!isAdmin(req)) return res.status(401).json({ error: 'unauthorized' });
      const body = req.body;
      if (!valid(body)) return res.status(400).json({ error: 'invalid' });
      const data = {
        roster: body.roster, att: body.att || {}, fix: body.fix || {},
        teams: body.teams, result: body.result || null,
      };
      await sql`insert into app_state (id, data, updated_at)
        values (${ID}, ${JSON.stringify(data)}::jsonb, now())
        on conflict (id) do update set data = excluded.data, updated_at = now()`;
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'method' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'server' });
  }
}
