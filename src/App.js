import logo from "./logo.svg";
import "./App.css";
import { NavLink, Route, Routes } from "react-router-dom";
import { Notfound } from "./Components/Notfound";
import { Home } from "./Components/Home";
import { Support } from "./Components/Support";
import { About } from "./Components/About";
import { Lab } from "./Components/Lab";
import { Doubt } from "./Components/Doubt";
import { Link } from "react-router-dom";
import { HEADER } from "./HEADER";
function App() {
  return (
    <div className="App">
      <nav>
        <ul>
          {/* <li>
          <Link to='/'> HOME PAGE </Link>
          </li>
          <li>
          <Link to='support'> SUPPORT PAGE</Link>
          </li>
          <li>
          <Link to='about'> ABOUT PAGE</Link>
          </li>
          <li>
          <Link to='Labs'> LAB PAGE </Link>
          </li>
          <li>
           <Link to='Doubt'> DOUBT PAGE</Link>
           </li>
           <li>
          <Link to='*'> NOT FOUND PAGE </Link>
          </li> */}

           {/* /*  nav click gives us active
            class which help to identify which linked is clicked */
             /* we can style using  that active class  */}
          <li>
            <NavLink to="/"> HOME PAGE </NavLink>
           
          </li>
          <li>
            <NavLink to="support"> SUPPORT PAGE</NavLink>
          </li>
          <li>
            <NavLink to="about"> ABOUT PAGE</NavLink>
          </li>
          <li>
            <NavLink to="Labs"> LAB PAGE </NavLink>
          </li>
          <li>
            <NavLink to="Doubt"> DOUBT PAGE</NavLink>
          </li>
          <li>
            <NavLink to="*"> NOT FOUND PAGE </NavLink>
          </li>
        </ul>
      </nav>
 {/* // NESTING ROUTING
 // parent component dont allow child components to show thats why we will use outlet tag in case of parent component */}
      <Routes>
         {/* // parent route  */}
        <Route path="/" element={<HEADER></HEADER>}>
        {/* // whenever we create nested route we need a  index element which become default route  */}
        <Route index element={<Home></Home>} ></Route>
        <Route path="/support" element={<Support></Support>}></Route>
        <Route path="/about" element={<About></About>}></Route>
        <Route path="/Labs" element={<Lab></Lab>}></Route>
        <Route path="/Doubt" element={<Doubt></Doubt>}></Route>
        <Route path="*" element={<Notfound></Notfound>}></Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
