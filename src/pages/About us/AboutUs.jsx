import { Footer } from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import style from "./AboutUs.module.css";
import pic from "./../../assest/pic/undraw_bookshelves_vhu6.svg";
import openBook from "./../../assest/pic/book.png";
import closeBook from "./../../assest/pic/book (1).png";
import heart from "./../../assest/pic/heart.png";
import search from "./../../assest/pic/loupe.png";
import programer from "./../../assest/pic/undraw_laravel-and-vue_fios.svg";
import telegram from "./../../assest/pic/2000px-Telegram_logo.svg.png"
import insta from "./../../assest/pic/instagram_PNG10.png"
import telephon from "./../../assest/pic/Mobile-Phone-icon.png"


function AboutUs() {
  return (
    <div className={style.aboutWrapper}>
      <Navbar />

      <div className={style.contentWrapper}>
        <h1>درباره ما</h1>
        <p>
          📚 این وبسایت برای علاقه‌مندان به کتاب ساخته شده تا بتوانند راحت‌تر
          کتاب‌های مورد علاقه‌شان را جستجو، مرور و ذخیره کنند.
        </p>
        <img src={pic} />
        <div className={style.aboutCardWrapper}>
          <div className={style.cardChild}>
            <img src={search} alt="" />
            <h3>جستجوی سریع کتاب</h3>
            <p>در صدم ثانیه کتاب مورد علاقتو پیدا کن</p>
          </div>
          <div className={style.cardChild}>
            <img src={openBook} alt="" />
            <h3> کتاب با موضوعات مختلف </h3>
            <p>موضوعات متنو و کتاب های پر فروش</p>
          </div>
          <div className={style.cardChild}>
            <img src={heart} alt="" />
            <h3> دسته بندی کتاب های مورد علاقه</h3>
            <p>کتاب‌های محبوبت رو همیشه همراه خودت داشته باش </p>
          </div>
          <div className={style.cardChild}>
            <img src={closeBook} alt="" />
            <h3>کتاب جدید قرار بده</h3>
            <p>کتابی که فکر میکنی جاش خالیه به لیست اضافه کن</p>
          </div>
        </div>

        <div className={style.authorInfo}>
          <div className={style.titleInfo}>
            <div>
              <h2>توسعه دهنده</h2>
              <h3>عرشیا مختاری</h3>
              <p>علاقه مند به یادگیری برنامه نویسی و طراحی وب</p>
            </div>
            <div>
              <h2>تماس با ما</h2>
              <p>mokhtari.arshia@gmail.com</p>
            </div>
          </div>
          <img src={programer} alt="" />
        </div>
      </div>
      <div className={style.socialIcon}>
        <img src={telegram} alt="" />
        <img src={insta} alt="" />
        <img src={telephon} alt="" />
      </div>
      <Footer />
    </div>
  );
}

export default AboutUs;
