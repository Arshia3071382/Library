import { Link } from "react-router-dom";
import logo from "./../../assest/pic/OIG4-removebg-preview.png";
import style from "./Navbar.module.css";


function Navbar() {
  return (
    <div>
      <div className="container">
        <div className={style.navWrapper}>
          <ul>
            <Link to={"/"}>
            <li>خانه</li>
            </Link>
            <Link to={"/about"}>
            <li>درباره ما</li>
            </Link>
           <Link to={"/createArticle"}>
              <li>اضافه کردن کتاب</li>
           </Link>
          </ul>
          <img src={logo} alt="logo" />
        </div>
      
      </div>
    </div>
  );
}

export default Navbar;
