import style from "./Article.module.css"
import pic from "./../../assest/pic/OIG4-removebg-preview.png"

function Article(props) {
  return (
    <div className="container"  >
      <div className={style.articleWrapper}>
        <img src={props.article.image_url}  />
        <h2>{props.article.title}</h2>
        <h4> نویسنده :{props.article.author}</h4>
        <h6> تعداد صفحات : {props.article.pages} </h6>
      </div>
    </div>
  );
}

export default Article
