import { Router } from 'express'
import journalRoutes from './journalRoutes.js'
import contactRoutes from './contactRoutes.js'
import newsletterRoutes from './newsletterRoutes.js'
import chatRoutes from './chatRoutes.js'

const router = Router()

router.get('/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }))
router.use('/journal', journalRoutes)
router.use('/contact', contactRoutes)
router.use('/newsletter', newsletterRoutes)
router.use('/chat', chatRoutes)

export default router
