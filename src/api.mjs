import { users, articles } from "./data.mjs"
import { createPOST, createSpecificHandler } from "./helper.mjs"

const controles = {
    addUsers: (req, res) => {
        try {

        } catch (err) {
            console.log(err)
            res.status(500).send("internal server error")
            return
        }
        res.append("content-type", "application/json")
        res.status(201)
        const { id, name } = req.body
        const data = {
            id,
            name
        }
        users.push(data)
        res.send('good add user')
    },
    addArticles: (req, res) => {
        const { id, title } = req.body
        const data = {
            id,
            title
        }
        articles.push(data)
        res.send('good add article')
    }

}


const generatorGetRes = {
    resROOT: (req, res) => {
        res.status(200)
        res.append("content-type", "text/html")
        res.send('Get root route')
    },
    resUSERS: (req, res) => {
        res.status(200)
        res.append("content-type", "application/json")
        res.send(users)
    },
    resARTICLES: (req, res) => {
        res.status(200)
        res.append("content-type", "application/json")
        res.send(articles)
    }

}
const generatorPostRes = {
    postUsers: createPOST({
        collection: users,
        field: 'name',
        logLabel: 'user added'
    }),
    postArticles: createPOST({
        collection: articles,
        field: 'title',
        logLabel: 'article added'
    })
}
const generatorSpecificApi = {
    getUserById: createSpecificHandler.specificGet(
        users,
        'name',
        'get user by id',
        'userId'
    ),
    putUserById: createSpecificHandler.specificPut(
        users,
        'name',
        'updated user',
        'userId'
    ),
    deleteUserById: createSpecificHandler.specificDelete(
        users,
        'userId'
    ),
    getArticleById: createSpecificHandler.specificGet(
        articles,
        'title',
        'get article by id',
        'articleId'
    ),
    putArticleById: createSpecificHandler.specificPut(
        articles,
        'title',
        'updated article',
        'articleId'
    ),
    deleteArticleById: createSpecificHandler.specificDelete(
        articles,
        'articleId'
    ),
}
export { generatorGetRes, controles, generatorPostRes, generatorSpecificApi }