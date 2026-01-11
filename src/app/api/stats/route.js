import pool from '@/lib/db';

// GET: Obtener estadísticas del MES ACTUAL
export async function GET() {
  try {
    // 1. Pedidos por mes (Últimos 6 meses)
    const ordersByMonth = await pool.query(`
      SELECT TO_CHAR(created_at, 'Month') as month, COUNT(*) as count 
      FROM order_tracking 
      WHERE created_at > current_date - interval '6 months'
      GROUP BY TO_CHAR(created_at, 'Month'), EXTRACT(MONTH FROM created_at)
      ORDER BY EXTRACT(MONTH FROM created_at)
    `);

    // 2. Productos más vendidos (Top 5 del mes actual)
    const topProducts = await pool.query(`
      SELECT product_name, COUNT(*) as count 
      FROM order_tracking 
      WHERE date_trunc('month', created_at) = date_trunc('month', current_date)
      GROUP BY product_name 
      ORDER BY count DESC 
      LIMIT 5
    `);

    // 3. Categorías más populares (Mes actual)
    const topCategories = await pool.query(`
      SELECT category, COUNT(*) as count 
      FROM order_tracking 
      WHERE date_trunc('month', created_at) = date_trunc('month', current_date)
      GROUP BY category 
      ORDER BY count DESC
    `);

    return Response.json({
      monthly: ordersByMonth.rows,
      products: topProducts.rows,
      categories: topCategories.rows
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// POST: Registrar un nuevo clic (Intención de compra)
export async function POST(request) {
  try {
    const { product_name, category } = await request.json();
    await pool.query(
      'INSERT INTO order_tracking (product_name, category) VALUES ($1, $2)',
      [product_name, category]
    );
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}