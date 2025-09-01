import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import Navbar from "./../../components/Navbar/Navbar"
import style from "./ArticlePage.module.css"
import { Footer } from "../../components/Footer/Footer";
function ArticlePage(){
    const params = useParams()
    const [article , setArticle] = useState([])

    useEffect(() =>{
        axios.get(`http://localhost:8000/article/${params.id}`).then(res => {
            setArticle(res.data)
        })
    })
   

    return(
        <div className={style.ArticleContainer}>
            <Navbar />
            <div className={style.articlePageWrapper}>
                <h1>{article.title}</h1>
                <h3>نویسنده : {article.author}</h3>
                <h5>تعداد صفحات : {article.pages}</h5>
                <h5>مدت زمان تقریبی مطالعه : {article.reading_time_minutes} دقیقه</h5>

                <img src={article.image_url}/>

                <p>{article.content}</p>

                <button>دانلود کتاب</button>
            </div>
            <Footer />
        </div>
    )
}

export default ArticlePage