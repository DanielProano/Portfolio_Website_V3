import { NextRequest, NextResponse } from 'next/server';
import { getUserSession } from '@/lib/auth0';
import { getPool } from '@/lib/db';

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const session = await getUserSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { name } = await request.json();
    if (!name?.trim()) return NextResponse.json({ error: 'Name required' }, { status: 400 });

    const pool = getPool();
    const result = await pool.query(
        'UPDATE idea_folders SET name=$1 WHERE id=$2 AND user_id=$3 RETURNING id, name, sort_order, created_at',
        [name.trim(), id, session.user.sub]
    );
    if (result.rows.length === 0) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ folder: result.rows[0] });
}

/** Deleting a folder deletes the ideas inside it (ON DELETE CASCADE). */
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const session = await getUserSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const pool = getPool();
    const owned = await pool.query(
        'SELECT id FROM idea_folders WHERE id=$1 AND user_id=$2',
        [id, session.user.sub]
    );
    if (owned.rows.length === 0) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const contents = await pool.query(
        'SELECT COUNT(*)::int AS n FROM ideas WHERE folder_id=$1 AND user_id=$2',
        [id, session.user.sub]
    );
    await pool.query('DELETE FROM idea_folders WHERE id=$1 AND user_id=$2', [id, session.user.sub]);

    return NextResponse.json({ ok: true, deleted_ideas: contents.rows[0].n });
}
