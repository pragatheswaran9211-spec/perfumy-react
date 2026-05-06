import ReactDOM from 'react-dom/client';
import "./style.css"

import one from "./images/one.jpg"
import two from "./images/two.jpg"
import three from "./images/three.jpg"


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render("hello");









root.render(
    <div>
        <Navbar></Navbar>
        <Search></Search>
        <Products></Products>
        <About></About>
        <Footer></Footer>

    </div>);