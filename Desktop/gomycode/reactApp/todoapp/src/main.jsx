// main.jsx
// Entry point: mounts the React app into the DOM and wires Redux Provider.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import { Provider } from 'react-redux'
import { store } from './redux/store'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Provide the Redux store to the entire component tree */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
