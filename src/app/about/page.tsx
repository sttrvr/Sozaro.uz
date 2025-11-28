import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Biz haqimizda</h1>
      
      <div className="prose max-w-none">
        <p className="text-lg leading-relaxed mb-6">
          Sozaro.uz - O'zbekistondagi eng ishonchli va dolzarb yangiliklar platformasi. Biz 2025-yilda 
          mamlakatimiz aholisiga tezkor, ishonchli va objektiv axborot yetkazish maqsadida faoliyat 
          ko'rsatayapmiz.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">Bizning missiyamiz</h2>
        <p className="mb-6">
          Sozaro.uz sifatida biz O'zbekiston yangiliklarini dunyoga tanitish, mamlakatimizdagi 
          voqealarni vaqti bilan axborot yetkazish orqali jamiyatni ogohlantirish va u bilan birga 
          yangi avlod jurnalistlarini tarbiyalash missiyasini olib boramiz.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">Jamoa</h2>
        <p className="mb-6">
          Bizning jamoamiz tajribali jurnalistlar, foto-reportajchilar, video-operatorlar va texnik 
          mutaxassislardan iborat. Har bir jamoa a'zosi o'z ishining ustasi bo'lib, yangiliklarga 
          nisbatan mas'uliyat bilan yondashadi.
        </p>
        
        <div className="grid md:grid-cols-3 gap-6 my-8">
          <div className="bg-gray-100 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2">Jurnalistika</h3>
            <p className="text-gray-600">Objektiv va tezkor axborot</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2">Ishonchlilik</h3>
            <p className="text-gray-600">Har doim haqiqatni aytamiz</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2">Innovatsiyalar</h3>
            <p className="text-gray-600">Zamonaviy texnologiyalar</p>
          </div>
        </div>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">Aloqa</h2>
        <p className="mb-6">
          Biz bilan bog'lanish uchun <Link href="/contact" className="text-primary hover:underline">aloqa sahifasidan</Link> foydalaning yoki 
          quyidagi manzillarga murojaat qiling:
        </p>
        <ul className="list-disc pl-6 mb-6">
          <li>Email: info@sozaro.uz</li>
          <li>Telefon: +998 90 123 45 67</li>
          <li>Manzil: Toshkent sh., Yunusobod t., Olmos ko'chasi, 12-uy</li>
        </ul>
      </div>
    </main>
  );
}