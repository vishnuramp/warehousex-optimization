-- Optimized Query for retrieving customer orders

SELECT
    o.order_id,
    o.order_date,
    o.total_amount,
    c.customer_name
FROM Orders o
INNER JOIN Customers c
    ON o.customer_id = c.customer_id
WHERE c.customer_name = ?
ORDER BY o.order_date DESC;