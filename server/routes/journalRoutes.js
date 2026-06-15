import { Router } from 'express'
import { listPosts, getPost } from '../controllers/journalController.js'

const router = Router()
router.get('/', listPosts)
router.get('/:slug', getPost)
export default router
