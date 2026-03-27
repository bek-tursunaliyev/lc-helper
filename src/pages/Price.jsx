import React from "react";
import "./price.css";

const Price = () => {
  return (
    <div className="pricing-page">
      <h1 className="pricing-title">Obuna rejalari</h1>
      <p className="pricing-subtitle">
        O‘quv markazingiz uchun mos tarifni tanlang
      </p>

      <div className="pricing-container">

        {/* BASIC */}
        <div className="pricing-card">
          <h2>Basic</h2>

          <div className="price">
            99 000 <span>so'm / oy</span>
          </div>

          <ul className="features">
            <li>50 ta o‘quvchigacha</li>
            <li>Davomat nazorati</li>
            <li>To‘lovlarni ko‘rish</li>
            <li>Texnik yordam</li>
          </ul>

          <button className="btn">Tanlash</button>
        </div>

        {/* STANDARD */}
        <div className="pricing-card popular">
          <div className="badge">Eng mashhur</div>

          <h2>Standard</h2>

          <div className="price">
            199 000 <span>so'm / oy</span>
          </div>

          <ul className="features">
            <li>200 ta o‘quvchigacha</li>
            <li>Davomat va statistika</li>
            <li>SMS xabarnoma</li>
            <li>To‘lov nazorati</li>
            <li>24/7 qo‘llab-quvvatlash</li>
          </ul>

          <button className="btn primary">
            Tanlash
          </button>
        </div>

        {/* PREMIUM */}
        <div className="pricing-card">
          <h2>Premium</h2>

          <div className="price">
            299 000 <span>so'm / oy</span>
          </div>

          <ul className="features">
            <li>Cheksiz o‘quvchilar</li>
            <li>To‘liq hisobotlar</li>
            <li>Admin panel</li>
            <li>API integratsiya</li>
            <li>Prioritet support</li>
          </ul>

          <button className="btn">
            Tanlash
          </button>
        </div>

      </div>
    </div>
  );
};

export default Price;