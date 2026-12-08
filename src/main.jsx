import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import ScrollToTop from './ScrollToTop.jsx'
import AuthProvider from './providers/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(
      <BrowserRouter>
        <ScrollToTop/>
        <AuthProvider>
        <App />
        </AuthProvider>
      </BrowserRouter>
)
