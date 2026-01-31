/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api'

const AppContext = createContext()

export const AppProvider = ({ children }) => {
	const navigate = useNavigate()

	const [token, setToken] = useState(null)
	const [blogs, setBlogs] = useState([])
	const [input, setInput] = useState('')

	const fetchBlogs = async () => {
		try {
			const { data } = await api.get('/api/blog/all')
			data.success ? setBlogs(data.blogs) : toast.error(data.message)
		} catch (error) {
			toast.error(error.message)
		}
	}

	useEffect(() => {
		fetchBlogs()
		const token = localStorage.getItem('token')
		if (token) {
			setToken(token)
			api.defaults.headers.common['Authorization'] = `${token}`
		}
	}, [])

	const value = {
		navigate,
		token,
		setToken,
		blogs,
		setBlogs,
		input,
		setInput,
	}

	return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppContext = () => {
	return useContext(AppContext)
}
