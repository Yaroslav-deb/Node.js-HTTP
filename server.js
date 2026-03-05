import http from 'node:http'; 
import { readFile } from 'node:fs/promises'; 
import { PORT } from './config.js'; 

const server = http.createServer(async (req, res) => {
    console.log(`[${new Date().toISOString()}] Отримано запит: ${req.method} ${req.url}`);

    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/api/events' && req.method === 'GET') {
        try {
            const data = await readFile('./data.json', 'utf-8');
            res.statusCode = 200; 
            res.end(data); 
        } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: "Не вдалося прочитати файл. Внутрішня помилка сервера." })); 
        }
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Маршрут не знайдено" })); 
    }
});

server.listen(PORT, () => {
    console.log(`Сервер запущено: http://localhost:${PORT}/api/events`);
});