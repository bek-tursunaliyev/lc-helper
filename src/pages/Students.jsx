import React from "react";
import "./students.css";

const Students = () => {
  return (
    <div className="students-page container">

      {/* Section 1 */}
      <div className="info-section">
        <div className="info-text">
          <h2>Students App nima?</h2>
          <p>
            Students App — bu o‘quv markazlar faoliyatini boshqarish uchun
            yaratilgan zamonaviy yordamchi dastur hisoblanadi. Ushbu dastur
            orqali administratorlar o‘quvchilar haqidagi barcha ma’lumotlarni
            bir joyda saqlashi va ularni oson boshqarishi mumkin. Masalan,
            o‘quvchining ismi, telefon raqami, guruh ma’lumotlari va davomat
            holatini tez va qulay tarzda ko‘rish imkoniyati mavjud bo‘ladi.
          </p>
        </div>

        <div className="info-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Students App"
          />
        </div>
      </div>

      {/* Section 2 */}
      <div className="info-section reverse">
        <div className="info-text">
          <h2>Qanday yordam beradi?</h2>
          <p>
            Students App kundalik ish jarayonlarini avtomatlashtiradi va vaqtni
            tejaydi. O‘qituvchilar va menejerlar o‘quvchilarni guruhlarga
            biriktirish, dars jadvalini nazorat qilish, davomatni belgilash va
            to‘lovlarni kuzatish kabi vazifalarni bir necha soniya ichida
            bajarishlari mumkin. Bu esa markaz ishini ancha tartibli va samarali
            qiladi.
          </p>
        </div>

        <div className="info-image">
          <img
            src="https://images.unsplash.com/photo-1588072432836-e10032774350"
            alt="Automation"
          />
        </div>
      </div>

      {/* Section 3 */}
      <div className="info-section">
        <div className="info-text">
          <h2>Nega aynan Students App?</h2>
          <p>
            Students App o‘quv markazlar rivojlanishi uchun muhim vosita
            hisoblanadi. O‘quvchilar soni oshgani sari ma’lumotlarni qo‘lda
            boshqarish qiyinlashadi. Ushbu dastur esa barcha jarayonlarni yagona
            tizimga birlashtiradi va rahbariyatga tezkor qaror qabul qilishda
            yordam beradi. Natijada xizmat sifati oshadi va boshqaruv yanada
            osonlashadi.
          </p>
        </div>

        <div className="info-image">
          <img
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df"
            alt="Education system"
          />
        </div>
      </div>

    </div>
  );
};

export default Students;