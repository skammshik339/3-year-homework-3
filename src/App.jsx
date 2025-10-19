import { useState } from 'react'
import List from './components/List/List'
import Button from './components/Button/Button'
import Name from './components/Name/Name'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <div className="main-block">
        <div className="block1">
          <h1 className='h1'>Оценки учащихся</h1>
        </div>
        <div className="block2">
          <List />
        </div>
        <div className="block3">
          <Name />
          <Button />
        </div>
      </div>
    </div>
  )
}

export default App
