const express = require('express');
const app = express();

app.use(express.json());

let orders = [
    { id: 1, customer: 'გიორგი', item: 'ხაჭაპური', price: 15, status: 'Completed' },
    { id: 2, customer: 'ნინო', item: 'პიცა მარგარიტა', price: 25, status: 'Preparing' },
    { id: 3, customer: 'დათო', item: 'ცეზარი', price: 18, status: 'Pending' }
];

app.get('/api/orders', (req, res) => {
    res.status(200).json(orders);
});

app.get('/api/orders/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const order = orders.find(o => o.id === id);
    if (order) {
        res.status(200).json(order);
    } else {
        res.status(404).json({ message: 'შეკვეთა ვერ მოიძებნა' });
    }
});

app.get('/api/orders/status/:statusName', (req, res) => {
    const statusName = req.params.statusName;
    const filtered = orders.filter(o => o.status === statusName);
    res.status(200).json(filtered);
});

app.get('/api/revenue', (req, res) => {
    const totalRevenue = orders
        .filter(o => o.status === 'Completed')
        .reduce((sum, o) => sum + o.price, 0);
    res.status(200).json({ totalRevenue });
});

app.post('/api/orders', (req, res) => {
    const { customer, item, price } = req.body;
    if (!customer || !item || !price) {
        return res.status(400).json({ message: 'ყველა ველი სავალდებულოა' });
    }
    const newOrder = {
        id: orders.length + 1,
        customer,
        item,
        price,
        status: 'Pending'
    };
    orders.push(newOrder);
    res.status(201).json(newOrder);
});

app.put('/api/orders/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const order = orders.find(o => o.id === id);
    if (!order) {
        return res.status(404).json({ message: 'შეკვეთა ვერ მოიძებნა' });
    }
    const { customer, item, price, status } = req.body;
    if (customer) order.customer = customer;
    if (item) order.item = item;
    if (price) order.price = price;
    if (status) order.status = status;
    res.status(200).json(order);
});

app.patch('/api/orders/:id/status', (req, res) => {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    if (!status) {
        return res.status(400).json({ error: 'სტატუსის ველი სავალდებულოა' });
    }
    const order = orders.find(o => o.id === id);
    if (!order) {
        return res.status(404).json({ message: 'შეკვეთა ვერ მოიძებნა' });
    }
    order.status = status;
    res.status(200).json(order);
});

app.delete('/api/orders/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) {
        return res.status(404).json({ message: 'შეკვეთა ვერ მოიძებნა' });
    }
    orders.splice(index, 1);
    res.status(200).json({ message: 'შეკვეთა წაშლილია' });
});

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});