import pool from '@/lib/db';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY id DESC');
    return Response.json(result.rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const result = await saveProduct(formData);
    return Response.json(result);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// METODO PUT: Ahora sirve para Ocultar/Mostrar Y TAMBIÉN para Editar todo
export async function PUT(request) {
  try {
    // Verificamos si es JSON (para ocultar/mostrar rápido) o FormData (edición completa con foto)
    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      // Lógica simple: Solo cambiar visibilidad
      const body = await request.json();
      const { id, is_active } = body;
      const result = await pool.query(
        'UPDATE products SET is_active = $1 WHERE id = $2 RETURNING *',
        [is_active, id]
      );
      return Response.json(result.rows[0]);
    } else {
      // Lógica compleja: Edición completa (posiblemente con foto nueva)
      const formData = await request.formData();
      const id = formData.get('id');
      
      // 1. Datos básicos
      const title = formData.get('title');
      const description = formData.get('description');
      const price = formData.get('price');
      const category = formData.get('category');
      const file = formData.get('image');

      let imageUrl = null;

      // 2. Si subieron una foto NUEVA, la procesamos
      if (file && file.size > 0) {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const uploadResult = await new Promise((resolve, reject) => {
          cloudinary.uploader.upload_stream({ folder: 'pasteleria' }, (err, res) => {
            if (err) reject(err); else resolve(res);
          }).end(buffer);
        });
        imageUrl = uploadResult.secure_url;
      }

      // 3. SQL Dinámico: Actualizamos foto SOLO si hay una nueva, si no, mantenemos la anterior
      let sql, values;
      if (imageUrl) {
        sql = `UPDATE products SET title=$1, description=$2, price=$3, category=$4, image_url=$5 WHERE id=$6 RETURNING *`;
        values = [title, description, price, category, imageUrl, id];
      } else {
        sql = `UPDATE products SET title=$1, description=$2, price=$3, category=$4 WHERE id=$5 RETURNING *`;
        values = [title, description, price, category, id];
      }

      const dbResult = await pool.query(sql, values);
      return Response.json(dbResult.rows[0]);
    }
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    await pool.query('DELETE FROM products WHERE id = $1', [id]);
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// Función auxiliar para guardar (usada en POST)
async function saveProduct(formData) {
  const title = formData.get('title');
  const description = formData.get('description');
  const price = formData.get('price');
  const category = formData.get('category');
  const file = formData.get('image');

  if (!file) throw new Error("Imagen requerida");

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadResult = await new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream({ folder: 'pasteleria' }, (err, res) => {
      if (err) reject(err); else resolve(res);
    }).end(buffer);
  });

  const sql = `INSERT INTO products (title, description, price, category, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *`;
  const values = [title, description, price, category, uploadResult.secure_url];
  const dbResult = await pool.query(sql, values);
  return dbResult.rows[0];
}