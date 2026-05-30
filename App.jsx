import {BrowserRouter as Router, Routes, Route, Link} from "react-route-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

function App(){
  return(
    <Router>
      <div>
        <h2>My First Multi Page App</h2>
        <nav>
        <Link to ="/">Home</Link> | (" ");
        <Link to ="/about">About</Link> | (" ");
        <Link to ="/contact">Contact</Link> | (" ");
        </nav>
        <hr />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      </div>
    </Router>
  );
}
export default App;