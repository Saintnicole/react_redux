// App.jsx
// Root component for the Todo application.
// It only takes care of layout and composing the main features:
// - <AddTask /> to create new todos
// - <ListTask /> to display, filter, edit, and toggle tasks

import React from 'react'
import AddTask from './components/Addtask'
import ListTask from './components/Listtask'

function App() {
  return (
    <>
      <div style={{ maxWidth: 640, margin: '20px auto' }}>
        <h1>Simple ToDo (React + Redux)</h1>
        {/* Component to add new tasks (id, description, isDone is handled in Redux) */}
        <AddTask />
        {/* Component that lists tasks, filters them, and delegates to <Task /> */}
        <ListTask />
      </div>
    </>
  )
}

export default App
