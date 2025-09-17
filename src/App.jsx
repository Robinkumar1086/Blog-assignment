import React from 'react'
import BlogListPage from './pages/BlogListPage';
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom';
import BlogDetailsPage from './pages/BlogDetailsPage';


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<BlogListPage/>} />
        <Route path='blog/:id' element={<BlogDetailsPage/>} />
      </Routes>
    </Router>
    
  )
}

export default App
