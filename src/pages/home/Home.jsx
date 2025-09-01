import { Link, Routes, useParams, useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Article from "../../components/article/Article";
import style from "./Home.module.css";
import { useEffect, useState } from "react";
import axios from "axios";
import search from "./../../assest/pic/searchIcon.png";
import { Footer } from "../../components/Footer/Footer";
function Home() {
  const [article, setArticle] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:8000/article")
      .then((res) => {
        setArticle(res.data);
      })
      .catch((error) => console.log(error));
  }, []);

  const filteredArticles = article.filter(
    (art) =>
      art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.author.toLowerCase().includes(searchTerm.toLowerCase())
    
  );
  return (
    <div className={style.homeWrapper}>
      <Navbar />
      <div className={style.searchWrapper}>
        <div className={style.hWrapper}>
          <h1>کتابخانه من</h1>
          <h4>مرجعی برای معرفی و دانلود کتاب ها</h4>
        </div>
        <div className={style.searchBox}>
          <img src={search} alt="" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="جستجوی کتاب ..."
          />
        </div>
      </div>

      <div className={style.articleCard}>
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <Link to={`/articlePage/${article.id}`} key={article.id}>
              <Article article={article} />
            </Link>
          ))
        ) : (
         <p>😕 !هیچ کتابی مطابق جستجوی شما پیدا نشد، دوباره امتحان کنید ✨</p>

        )}
      </div>

      <Footer />
    </div>
  );
}

export default Home;
