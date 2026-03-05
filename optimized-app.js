const mysql = require("mysql2/promise");

async function getCustomerOrders(customerName) {

    const connection = await mysql.createConnection({
        host: "localhost",
        user: "root",
        password: "password",
        database: "warehouse"
    });

    const query = `
        SELECT
            o.order_id,
            o.order_date,
            o.total_amount,
            c.customer_name
        FROM Orders o
        INNER JOIN Customers c
        ON o.customer_id = c.customer_id
        WHERE c.customer_name = ?
        ORDER BY o.order_date DESC
    `;

    const [rows] = await connection.execute(query, [customerName]);

    console.log(rows);

    await connection.end();
}

getCustomerOrders("John");