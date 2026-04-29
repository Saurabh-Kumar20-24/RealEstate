import React from 'react'
import List from './pages/List'
import {BrowserRouter,Route, Routes} from 'react-router-dom';
import Create from './pages/Create';
import Edit from './pages/Edit';
import Show from './pages/Show';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route  path="/" element={<List/>}/>
        <Route path="/create" element={<Create />} />
        <Route path="/edit/:id" element={<Edit />} />
        <Route path="/show/:id" element={<Show />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
