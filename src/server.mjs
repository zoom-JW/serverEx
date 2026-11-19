// Реалізація EXPRESS сервера відповідно до завдання, описаного у файлі ASSIGNMENT.md

// Імпортуємо необхідні модулі
import express from 'express';
import { PORT } from './data.mjs';
import { generatorGetRes, generatorPostRes, generatorSpecificApi } from './api.mjs'


// Створюємо EXPRESS сервер

// Експорт для тестів
let server, app;

app = express();
app.use(express.json())

app.get('/', generatorGetRes.resROOT)


app.route('/users')
    .get(generatorGetRes.resUSERS)
    .post(generatorPostRes.postUsers)


app.route('/articles')
    .get(generatorGetRes.resARTICLES)
    .post(generatorPostRes.postArticles)

app.route('/users/:userId')
    .get(generatorSpecificApi.getUserById)
    .put(generatorSpecificApi.putUserById)
    .delete(generatorSpecificApi.deleteUserById)
app.route('/articles/:articleId')
    .get(generatorSpecificApi.getArticleById)
    .put(generatorSpecificApi.putArticleById)
    .delete(generatorSpecificApi.deleteArticleById)

app.use((req, res) => {
    res.status(404).send('Not Found');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Internal Server Error');
});

server = app.listen(PORT, () => { console.log("zpusc") })










export { server, app };
