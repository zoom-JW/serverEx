import { Router } from "express";
import { articleControllers, articleIdControllers } from "../controllers/articleController.mjs";
import { checkArticleAccess } from "../middlewares/articleAccessMid.mjs";
import { validateArticle, validateNumericId } from "../middlewares/validation.mjs";

const router = Router();
const { getArticles, createArticle } = articleControllers;
const { getArticleById, putArticleById, deleteArticleById } = articleIdControllers;
const { validateCreateArticle, validateUpdateArticle } = validateArticle;

router.route('/')
    .all(checkArticleAccess)
    .get(getArticles)
    .post(validateCreateArticle, createArticle);

router.route('/:articleID')
    .all(checkArticleAccess, validateNumericId('articleID'))
    .get(getArticleById)
    .put(validateUpdateArticle, putArticleById)
    .delete(deleteArticleById);

export default router;
