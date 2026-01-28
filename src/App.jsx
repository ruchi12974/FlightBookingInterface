import './App.css'
import Header from './components/Header/Header'
import PackageFlight from './components/PackageFlight/PackageFlight'
import Sidebar from './components/Sidebar/Sidebar' 

function App() {
  return (
    <div className="app-wrapper">
    <Header />
    <div className="main-container">
      <Sidebar /> 
      <PackageFlight/>
      </div>
    </div>
  )
}

export default App