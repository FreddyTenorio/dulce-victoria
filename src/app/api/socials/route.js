import pool from '@/lib/db';

// GET: Obtener todas las redes
export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM social_networks ORDER BY id ASC');
    return Response.json(result.rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// POST: Crear nueva red
export async function POST(request) {
  try {
    const { name, url } = await request.json();
    const result = await pool.query(
      'INSERT INTO social_networks (name, url) VALUES ($1, $2) RETURNING *',
      [name, url]
    );
    return Response.json(result.rows[0]);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// PUT: Editar o cambiar visibilidad
export async function PUT(request) {
  try {
    const { id, url, is_active } = await request.json();
    
    // Si enviamos is_active, actualizamos visibilidad
    if (is_active !== undefined) {
      await pool.query('UPDATE social_networks SET is_active = $1 WHERE id = $2', [is_active, id]);
    } 
    // Si enviamos URL, actualizamos el link
    if (url) {
      await pool.query('UPDATE social_networks SET url = $1 WHERE id = $2', [url, id]);
    }

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// DELETE: Borrar red
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    await pool.query('DELETE FROM social_networks WHERE id = $1', [id]);
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}