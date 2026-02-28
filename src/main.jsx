import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Users from './components/Users.jsx'
import Posts from './components/Posts.jsx'
import Comments from './components/Comments.jsx'
import NotFound from './components/notFound.jsx'
import UsersId from './components/UsersId.jsx'

const router = createBrowserRouter([
  {path:"/",element:<App/>},
  {path:"/users",element:<Users/>},
  {path:"/posts",element:<Posts/>},
  {path:"/comments",element:<Comments/>},
  {path:"/users/:id",element:<UsersId/>},
  {path:"/*",element:<NotFound/>},
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
