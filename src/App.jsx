/* No need to use BrowserRouter here as it is already used in main.jsx */

import Header from './components/Header'

import './App.css'

const App = () => (
  <div className="app-container">
    <div className="responsive-container">
      <Header />
    </div>
  </div>
)

export default App
