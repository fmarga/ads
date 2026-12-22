import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import NavBar from './components/NavBar/NavBar'
import Home from './pages/Home'
import About from './pages/About'
import Register from './pages/Register'
import List from './pages/List'
import { getSeries, createSerie, updateSerie as apiUpdateSerie, deleteSerie as apiDeleteSerie } from './services/serieApi'

function App() {
  const [series, setSeries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getSeries().then(setSeries)
      .catch(() => setError('Não foi possível carregar as séries'))
      .finally(() => setLoading(false))
  }, [])

  function addSerie(serie) {
    return createSerie(serie).then(created => {
      setSeries(prev => [...prev, created])
    })
  }

  function updateSerie(updated) {
    return apiUpdateSerie(updated).then(saved => {
      setSeries(prev => prev.map(s => (s.id === saved.id ? saved : s)))
    })
  }

  function deleteSerie(id) {
    return apiDeleteSerie(id).then(() => {
      setSeries(prev => prev.filter(s => s.id !== id))
    })
  }

  return (
    <>
      <NavBar />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/register' element={<Register onSave={addSerie} />} />
          <Route path='/series' element={<List series={series} loading={loading} error={error}
            onUpdate={updateSerie} onDelete={deleteSerie} />} />
        </Routes>
      </main>
    </>
  )
}

export default App;
