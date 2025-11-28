export default function PrivacyPage() {
  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Maxfiylik siyosati</h1>
      
      <div className="prose max-w-none">
        <p className="text-lg mb-6">
          Sozaro.uz veb-sayti maxfiylik siyosatiga xush kelibsiz. Ushbu hujjat bizning shaxsiy 
          ma'lumotlaringizni qanday to'playotganimiz, foydalanayotganimiz va himoya qilayotganimiz 
          to'g'risida ma'lumot beradi.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">1. To'planadigan ma'lumotlar</h2>
        <p className="mb-4">
          Saytimizdan foydalanganingizda, quyidagi turdagi ma'lumotlarni to'plashimiz mumkin:
        </p>
        <ul className="list-disc pl-6 mb-6">
          <li>Shaxsiy identifikatsiya ma'lumotlari (ism, email manzil, telefon raqam)</li>
          <li>Foydalanish statistikasi (brauzer turi, IP manzil, kirish vaqti)</li>
          <li>Cookie-fayllar orqali to'planadigan ma'lumotlar</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">2. Ma'lumotlardan foydalanish</h2>
        <p className="mb-4">
          To'plangan ma'lumotlarni quyidagi maqsadlarda foydalanamiz:
        </p>
        <ul className="list-disc pl-6 mb-6">
          <li>Sayt funksionalligini ta'minlash</li>
          <li>Mijozlarga yaxshiroq xizmat ko'rsatish</li>
          <li>Sayt faoliyatini tahlil qilish va yaxshilash</li>
          <li>Marketing maqsadlarida (faqat ruxsatingiz bilan)</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">3. Ma'lumotlarni himoya qilish</h2>
        <p className="mb-6">
          Shaxsiy ma'lumotlaringizni himoya qilish uchun biz barcha zamonaviy xavfsizlik 
          texnologiyalaridan foydalanamiz. Biroq internet orqali uzatiladigan ma'lumotlar hech qachon 
          100% xavfsiz bo'lmasa ham, biz ularni himoya qilishga harakat qilamiz.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">4. Cookie-fayllar</h2>
        <p className="mb-6">
          Saytimiz cookie-fayllardan foydalanadi. Bu veb-sayt tomonidan brauzeringizga joylashtiriladigan 
          kichik fayllar bo'lib, sayt tomonidan qanday foydalanilganini tushunishga yordam beradi.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">5. Uchinchi tomonlar</h2>
        <p className="mb-6">
          Biz shaxsiy ma'lumotlaringizni ishonchli uchinchi tomon xizmat ko'rsatuvchilar bilan 
          baham ko'rmaymiz, faqat qonun talablari yoki sayt xavfsizligini himoya qilish talabi 
          bajarilganda bundan mustasno.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">6. Bog'lanish</h2>
        <p className="mb-6">
          Agar sizda maxfiylik siyosati bo'yicha savollar yoki tashvishlar bo'lsa, biz bilan 
          bog'laning: <a href="mailto:privacy@sozaro.uz" className="text-primary hover:underline">privacy@sozaro.uz</a>
        </p>
      </div>
    </main>
  );
}