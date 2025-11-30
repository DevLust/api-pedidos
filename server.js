const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// --- 1. CONEXÃO COM O MONGODB ---
mongoose.connect('mongodb://localhost:27017/api_pedidos')
    .then(() => console.log('Conectado ao MongoDB com sucesso.'))
    .catch(err => console.error('Erro ao conectar ao MongoDB:', err));

// --- 2. MODELAGEM DOS DADOS (SCHEMA) ---
const OrderSchema = new mongoose.Schema({
    orderId: { type: String, required: true, unique: true },
    value: { type: Number, required: true },
    creationDate: { type: Date, required: true },
    items: [{
        productId: { type: Number, required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true }
    }]
});

const Order = mongoose.model('Order', OrderSchema);

// --- 3. FUNÇÃO DE TRANSFORMAÇÃO (MAPPING) ---
const transformOrderData = (inputData) => {
    return {
        orderId: inputData.numeroPedido,
        value: inputData.valorTotal,
        creationDate: inputData.dataCriacao,
        items: inputData.items.map(item => ({
            productId: parseInt(item.idItem), 
            quantity: item.quantidadeItem,
            price: item.valorItem
        }))
    };
};

// --- 4. ENDPOINTS ---

// [POST] Criar um novo pedido
app.post('/order', async (req, res) => {
    try {
        const finalOrderData = transformOrderData(req.body);
        const newOrder = new Order(finalOrderData);
        await newOrder.save();
        res.status(201).json({ message: "Pedido criado com sucesso", data: newOrder });
    } catch (error) {
        res.status(400).json({ error: "Erro ao criar pedido", details: error.message });
    }
});

// [GET] Listar todos os pedidos
// URL: http://localhost:3000/order/list
app.get('/order/list', async (req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// [GET] Obter pedido por ID
// URL: http://localhost:3000/order/v10089016vdb
app.get('/order/:id', async (req, res) => {
    try {
        const order = await Order.findOne({ orderId: req.params.id });
        if (!order) {
            return res.status(404).json({ message: "Pedido não encontrado" });
        }
        res.json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// [PUT] Atualizar pedido
app.put('/order/:id', async (req, res) => {
    try {
        const finalOrderData = transformOrderData(req.body);
        const updatedOrder = await Order.findOneAndUpdate(
            { orderId: req.params.id },
            finalOrderData,
            { new: true }
        );
        if (!updatedOrder) {
            return res.status(404).json({ message: "Pedido não encontrado para atualização" });
        }
        res.json(updatedOrder);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// [DELETE] Deletar pedido
app.delete('/order/:id', async (req, res) => {
    try {
        const deletedOrder = await Order.findOneAndDelete({ orderId: req.params.id });
        if (!deletedOrder) {
            return res.status(404).json({ message: "Pedido não encontrado para exclusão" });
        }
        res.json({ message: "Pedido deletado com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});