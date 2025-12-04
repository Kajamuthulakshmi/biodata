import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import FormCreate from './components/FormCreate'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [biodata, setBiodata] = useState([
    { degree: 'B.Tech', college: 'ABC University', schooling: 'XYZ School', marks: '85%' },
    { degree: 'M.Tech', college: 'DEF University', schooling: 'XYZ School', marks: '90%' }
  ])
  const [editingIndex, setEditingIndex] = useState(null)

  const addBiodata = (newData) => {
    if (editingIndex !== null) {
      const updatedBiodata = [...biodata]
      updatedBiodata[editingIndex] = newData
      setBiodata(updatedBiodata)
      setEditingIndex(null)
    } else {
      setBiodata([...biodata, newData])
    }
  }

  const handleEdit = (index) => {
    setEditingIndex(index)
    setCurrentPage('form')
  }

  const handleDelete = (index) => {
    const updatedBiodata = biodata.filter((_, i) => i !== index)
    setBiodata(updatedBiodata)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home biodata={biodata} onEdit={handleEdit} onDelete={handleDelete} />
      case 'about':
        return <About />
      case 'form':
        return <FormCreate addBiodata={addBiodata} editingData={editingIndex !== null ? biodata[editingIndex] : null} />
      default:
        return <Home biodata={biodata} onEdit={handleEdit} onDelete={handleDelete} />
    }
  }

  return (
    <div className="App">
      <Navbar setCurrentPage={setCurrentPage} />
      {renderPage()}
    </div>
  )
}

export default App
