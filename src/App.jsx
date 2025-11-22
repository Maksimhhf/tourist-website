import Home from "./Home/Home"
import Popup from "./Popup/Popup"
import Log_in from "./Log_in/Log_in"
import Sign_in from "./Sign_in/Sign_in"
import { Routes, Route } from 'react-router-dom'
import AllTours from "./AllTours/AllTours"
import Tours from "./Tours/Tours"
import Tour_page from "./Tour_page/Tour_page"
import ScrollToTop from "./ScrollTop/ScrollTop"
import Footer from "./Footer/Footer"



function App() {

  return (
    <div className="App">  
        {/* <Popup/> */}
        {/* <Calendar_web/> */}
        <ScrollToTop/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/tours" element={<AllTours/>}/>
          <Route path="/login" element={<Log_in/>}/>
          <Route path="/signin" element={<Sign_in/>}/>
          <Route path="/tours/:date" element={<Tours/>} />
          <Route path="/tour/:id" element={<Tour_page/>} />
          <Route path="/tour/:id" element={<Tour_page/>} />
        </Routes>
        <Footer/>
    </div>
  );
}

export default App