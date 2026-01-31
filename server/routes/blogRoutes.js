import express from 'express'
import {
	addBlog,
	addComment,
	deleteBlog,
	generateContent,
	getAllBlogs,
	getBlogById,
	getBlogComments,
	togglePublish,
} from '../controllers/blogController.js'
import upload from '../middlewares/multer.js'
import auth from '../middlewares/auth.js'

const blogRouter = express.Router()

blogRouter.post('/new', auth, upload.single('image'), addBlog)
blogRouter.get('/all', getAllBlogs)
blogRouter.get('/:blogId', getBlogById)
blogRouter.post('/delete', auth, deleteBlog)
blogRouter.post('/toggle-publish', auth, togglePublish)

// Comments
blogRouter.post('/add-comment', addComment)
blogRouter.post('/comments', getBlogComments)

// Gemini
blogRouter.post('/generate', auth, generateContent)

export default blogRouter
