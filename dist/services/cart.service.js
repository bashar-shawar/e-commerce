import pool from '../database/pool.js';
export async function getUserShoppingCart(userId) {
    return await pool.query(`
    SELECT ci.product_id AS productId, p.name AS productName, p.price, ci.quantity
    FROM cart_items ci
    INNER JOIN products p ON p.id = ci.product_id
    WHERE ci.user_id = $1
    ORDER BY ci.product_id
    `, [userId]);
}
//# sourceMappingURL=cart.service.js.map