import PageHero from '../PageHero';
import gavImage from '../../images/gav.jpg';

const VillageInfoPage = () => {
  return (
    <div>
      <PageHero 
        title="गावाची माहिती" 
        subtitle="माहिती"
        image={gavImage}
      />
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-teal-800">
              गावाबद्दल माहिती
            </h2>
            
            {/* Village Basic Information Card */}
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-teal-500">
                गावाची माहिती
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                    <div>
                      <p className="text-gray-600 font-medium">गावाचे नाव</p>
                      <p className="text-gray-800 text-lg font-semibold">वडनेर भैरव</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                    <div>
                      <p className="text-gray-600 font-medium">तालुका</p>
                      <p className="text-gray-800 text-lg font-semibold">चांदवड</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                    <div>
                      <p className="text-gray-600 font-medium">जिल्हा</p>
                      <p className="text-gray-800 text-lg font-semibold">नाशिक</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                    <div>
                      <p className="text-gray-600 font-medium">लोकसंख्या</p>
                      <p className="text-gray-800 text-lg font-semibold">१९२७३</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                    <div>
                      <p className="text-gray-600 font-medium">मुख्य व्यवसाय</p>
                      <p className="text-gray-800 text-lg font-semibold">शेती, पशुपालन, लघु उद्योग</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                    <div>
                      <p className="text-gray-600 font-medium">पाण्याचा स्त्रोत</p>
                      <p className="text-gray-800 text-lg font-semibold">विहीर, नळयोजना</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-gray-600 font-medium">सण व उत्सव</p>
                    <p className="text-gray-800 text-lg font-semibold">-</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 mt-4">
                  <div className="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-gray-600 font-medium">पर्यटन स्थळ</p>
                    <p className="text-gray-800 text-lg font-semibold">-</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Grampanchayat Adarsh Takta */}
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-teal-500">
                ग्रामपंचायत आदर्श तक्ता
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-teal-600 to-teal-700 text-white">
                      <th className="border border-gray-300 px-6 py-4 text-left font-bold text-lg">आदर्श घटक</th>
                      <th className="border border-gray-300 px-6 py-4 text-left font-bold text-lg">तपशील</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-teal-50 transition-colors">
                      <td className="border border-gray-300 px-6 py-4 font-semibold text-gray-800">स्वच्छता</td>
                      <td className="border border-gray-300 px-6 py-4 text-gray-700">
                        गाव स्वच्छ ठेवण्यावर भर, घनकचरा व्यवस्थापन युनिट, दैनंदिन कचरा संकलन साठी घंटागाडी
                      </td>
                    </tr>
                    <tr className="hover:bg-teal-50 transition-colors bg-gray-50">
                      <td className="border border-gray-300 px-6 py-4 font-semibold text-gray-800">पाणीपुरवठा</td>
                      <td className="border border-gray-300 px-6 py-4 text-gray-700">
                        महाजल अंतर्गत ६.५०लक्ष लिटर जल कुंभ, जल जीवन मिशन अंतर्गत २.५० लक्ष लिटर जल कुंभ, नियमित आणि शुद्ध पाणीपुरवठा, नागरिकांचे आरोग्य लक्षात घेऊन शुध्द जल आरो प्लांट.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Health Institutions */}
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-teal-500">
                आरोग्य संस्था यादी
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-teal-600 to-teal-700 text-white">
                      <th className="border border-gray-300 px-6 py-4 text-left font-bold text-lg">संस्थेचे नाव</th>
                      <th className="border border-gray-300 px-6 py-4 text-left font-bold text-lg">प्रकार</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-teal-50 transition-colors">
                      <td className="border border-gray-300 px-6 py-4 font-semibold text-gray-800">प्राथमिक आरोग्य केंद्र</td>
                      <td className="border border-gray-300 px-6 py-4 text-gray-700">आरोग्य सेवा</td>
                    </tr>
                    <tr className="hover:bg-teal-50 transition-colors bg-gray-50">
                      <td className="border border-gray-300 px-6 py-4 font-semibold text-gray-800">प्रा. आ. उपकेंद्र</td>
                      <td className="border border-gray-300 px-6 py-4 text-gray-700">प्राथमिक उपचार</td>
                    </tr>
                    <tr className="hover:bg-teal-50 transition-colors">
                      <td className="border border-gray-300 px-6 py-4 font-semibold text-gray-800">पशुवैद्यकीय दवाखाना</td>
                      <td className="border border-gray-300 px-6 py-4 text-gray-700">-</td>
                    </tr>
                    <tr className="hover:bg-teal-50 transition-colors bg-gray-50">
                      <td className="border border-gray-300 px-6 py-4 font-semibold text-gray-800">खाजगी दवाखाना</td>
                      <td className="border border-gray-300 px-6 py-4 text-gray-700">खाजगी उपचार</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VillageInfoPage;
