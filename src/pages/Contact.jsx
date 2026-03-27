import React from "react";
import "./contact.css";

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-left">
          <span className="contact-tag">Bog‘lanish</span>
          <h1>Biz bilan bog‘laning</h1>
          <p>
            Students App haqida qo‘shimcha ma’lumot olish, demo so‘rash yoki
            o‘quv markingiz uchun qulay tarifni tanlashni istasangiz, biz bilan
            bog‘laning. Biz sizga imkon qadar tez javob beramiz.
          </p>

          <div className="contact-info">
            <div className="contact-item">
              <h3>Telefon</h3>
              <p>+998 90 123 45 67</p>
            </div>

            <div className="contact-item">
              <h3>Email</h3>
              <p>studentsapp@gmail.com</p>
            </div>

            <div className="contact-item">
              <h3>Manzil</h3>
              <p>Farg‘ona, O‘zbekiston</p>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <form className="contact-form">
            <input type="text" placeholder="Ismingiz" />
            <input type="email" placeholder="Email manzilingiz" />
            <input type="text" placeholder="Telefon raqamingiz" />
            <textarea
              rows="6"
              placeholder="Xabaringizni yozing..."
            ></textarea>
            <button type="submit">Yuborish</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
