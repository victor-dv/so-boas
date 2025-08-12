import "./style/global.css"
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import { Sidebar } from "./components/Sidebar/Sidebar"

function App() {
  return (
    <div className="app">
      <Header />
      <div>
        <Sidebar />
      </div>
      <Footer />
    </div>
  )
}

export default App
