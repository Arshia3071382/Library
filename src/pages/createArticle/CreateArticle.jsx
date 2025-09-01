import Navbar from "../../components/Navbar/Navbar";
import style from "./CreateArticle.module.css";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import { useState } from "react";
import { Footer } from "../../components/Footer/Footer";

function CreateArticle() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const schema = yup.object().shape({
    title: yup.string().required("نام کتاب الزامی است"),
    author: yup.string().required("نام نویسنده الزامی است"),
    image_url: yup
      .string()
      .url("لینک وارد شده معتبر نیست")
      .required("لینک تصویر اجباری است"),
    short_desc: yup.string().required("توضیح کوتاه در مورد کتاب الزامی است"),
    pages: yup
      .number()
      .min(15, "تعداد صفحات نمی‌تواند کمتر از ۱۵ باشد")
      .max(500, "تعداد صفحات نمی‌تواند بیشتر از ۵۰۰ باشد")
      .required("تعداد صفحات الزامی است")
      .typeError("تعداد صفحات باید یک عدد باشد"),
  });
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    axios.post("http://localhost:8000/article", {
      title: data.title,
      author: data.author,
      image_url: data.image_url,
      pages: data.pages,
      content: data.short_desc,
      createdAt: new Date().toISOString()
    })
    .then(response => {
      console.log("مقاله با موفقیت ایجاد شد:", response.data);
      setSubmitStatus('success');
      reset();
    })
    .catch(error => {
      console.error("خطا در ایجاد مقاله:", error);
      setSubmitStatus('error');
    })
    .finally(() => {
      setIsSubmitting(false);
    });
  };
  
  return (
    <div className={style.createboxWrapper}>
      <Navbar />

      <form onSubmit={handleSubmit(onSubmit)}>
        <h2>ایجاد کتاب یا مقاله جدید</h2>

        <label>عنوان کتاب</label>
        <input
          {...register("title")}
          type="text"
          placeholder="مثلا شازده کوچولو"
        />
        {errors.title && <p className={style.error}>{errors.title.message}</p>}

        <label>نویسنده </label>
        <input
          {...register("author")}
          type="text"
          placeholder="مثلا ویلیام گلدینگ"
        />
        {errors.author && <p className={style.error}>{errors.author.message}</p>}

        <label> لینک تصویر</label>
        <input
          {...register("image_url")}
          type="text"
          placeholder="https://example.com/book.jpg"
        />
        {errors.image_url && <p className={style.error}>{errors.image_url.message}</p>}

        <label>توضیح کوتاه</label>
        <textarea
          {...register("short_desc")}
          placeholder="خلاصه‌ای کوتاه از کتاب..."
          rows="4"
        />
        {errors.short_desc && <p className={style.error}>{errors.short_desc.message}</p>}

        <label> تعداد صفحات</label>
        <input 
          {...register("pages")} 
          type="number" 
          min="15"
          max="500"
        />
        {errors.pages && <p className={style.error}>{errors.pages.message}</p>}

        <button 
          type="submit" 
          disabled={isSubmitting}
          className={isSubmitting ? style.submitting : ""}
        >
          {isSubmitting ? "در حال ثبت..." : "ثبت کتاب"}
        </button>

        {submitStatus === 'success' && (
          <p className={style.success}>مقاله با موفقیت ایجاد شد!</p>
        )}
        
        {submitStatus === 'error' && (
          <p className={style.error}>خطا در ایجاد مقاله. لطفا دوباره تلاش کنید.</p>
        )}
      </form>
      <Footer />
    </div>
  );
}

export default CreateArticle;