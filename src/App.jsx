import "./style/global.css"
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import { Sidebar } from "./components/Sidebar/Sidebar"
import {NewsGrid} from "./components/NewsGrid/NewsGrid"

function App() {
  return (
    <div className="app">
      <Header />
      <div className="main-content">
        <Sidebar />
        <NewsGrid />
      </div>
      <Footer />
    </div>
  )
}

export default App
