import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Bootstrap React app using React 18 root API
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* StrictMode helps detect potential issues in development */}
    <App />
  </StrictMode>,
)
