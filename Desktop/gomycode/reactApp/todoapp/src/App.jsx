import React from 'react'
import AddTask from './components/Addtask'
import ListTask from './components/Listtask'

function App() {
  

  return (
    <>
    <div style={{ maxWidth: 640, margin: '20px auto', }}>
      <h1>Simple ToDo (React + Redux)</h1>
      <AddTask />
      <ListTask />
    </div>

    </>
  )
}

export default App
