const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// --- BASE DE DATOS FANTASMA ---
// Asegúrate de que los nombres aquí coincidan con lo que Unity busca
let baseDeDatos = {
    "usuario1": {
        "tarjeta_power": false,
        "mascara_millonario": false,
        "mascara_guardia": false
    }
};

// 1. RUTA PRINCIPAL
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'bienvenida.html'));
});

// 2. SERVIR ARCHIVOS ESTÁTICOS
app.use(express.static('public'));

// --- ENDPOINTS ---

// Compra específica con mensajes claros
app.post('/comprar', (req, res) => {
    const { userId, item } = req.body;

    if (!baseDeDatos[userId]) {
        return res.status(404).json({ success: false, message: "Jugador no registrado en el sistema." });
    }

    // Lógica específica para la Tarjeta Power
    if (item === "tarjeta_power") {
        baseDeDatos[userId][item] = true;
        console.log(`[VENTA] Usuario ${userId} ha adquirido la Tarjeta Power.`);
        return res.json({ 
            success: true, 
            message: "¡Tarjeta Power adquirida! Ahora puedes usar el Dash en el juego.",
            item: item 
        });
    }

    // Lógica para el resto de items
    if (baseDeDatos[userId][item] !== undefined) {
        baseDeDatos[userId][item] = true;
        res.json({ success: true, message: `Has adquirido: ${item.replace('_', ' ')}` });
    } else {
        res.status(400).json({ success: false, message: "El item solicitado no existe en la tienda." });
    }
});

app.get('/inventario/:userId', (req, res) => {
    const userId = req.params.userId;
    if (baseDeDatos[userId]) {
        res.json(baseDeDatos[userId]);
    } else {
        res.status(404).json({ error: "Usuario no encontrado" });
    }
});

app.listen(PORT, () => {
    console.log(`-----------------------------------------`);
    console.log(` SERVIDOR SQUID GAME CORRIENDO EN PORT ${PORT}`);
    console.log(` http://localhost:${PORT}`);
    console.log(`-----------------------------------------`);
});