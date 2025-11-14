import sarpanchImage from '../images/sarpanch.jpg';
import upsarpanchImage from '../images/upsarpanch.jpg';
import sadasya1Image from '../images/sadasya1.jpg';
import sadasya2Image from '../images/sadasya2.jpg';
import sadasya3Image from '../images/sadasya3.jpg';
import dummyImage from '../images/dummy.jpg';
import sadasya4Image from '../images/sadasya4.jpg';
import sadasya5Image from '../images/sadasya5.jpg';
import sadasya6Image from '../images/sadasya6.jpg';
import sadasya7Image from '../images/sadasya7.jpg';
import sadasya8Image from '../images/sadasya8.jpg';
import sadasya9Image from '../images/sadasya9.jpg';
import sadasya10Image from '../images/sadasya10.jpg';
import sadasya11Image from '../images/sadasya11.jpg';
import sadasya12Image from '../images/sadasya12.jpg';
import sadasya13Image from '../images/sadasya13.jpg';
import sadasya14Image from '../images/sadasya14.jpg';
import gramsevakImage from '../images/gramsevak.jpg';

const Leadership = () => {
  // Static leadership data
  const sarpanch = {
    name: 'श्री. रावसाहेब फकीरराव भालेराव',
    role: 'सरपंच',
    image: sarpanchImage,
    phone: '9011824633 / 9423073433'
  };

  const upsarpanch = {
    name: 'सौ. मंगला पंडितराव देवरे',
    role: 'उपसरपंच',
    image: upsarpanchImage,
    phone: '8830583463'
  };

  const teamMembers = [
    {
      name: 'श्री.अरुण रामभाऊ पवार',
      role: 'सदस्य',
      image: sadasya1Image,
      phone: '8888129180 / 9404185180'
    },
    {
      name: 'सौ.प्रतिभा प्रकाश खिराडकर',
      role: 'सदस्य',
      image: sadasya2Image,
      phone: '8626059476'
    },
    {
      name: 'सौ. अश्विनी चेतन डंबाळे',
      role: 'सदस्य',
      image: sadasya3Image,
      phone: '7767035371'
    },
    {
      name: 'श्री. सुनील दत्तात्रय पाचोरकर',
      role: 'सदस्य',
      image: dummyImage,
      phone: '9422248947 / 9011049911'
    },
    {
      name: 'श्री. विजय विठ्ठल शिरसाठ',
      role: 'सदस्य',
      image: sadasya4Image,
      phone: '9822261751'
    },
    {
      name: 'सौ. माधुरी शेखर जाधव',
      role: 'सदस्य',
      image: sadasya5Image,
      phone: '9425112571'
    },
    {
      name: 'श्री. संजय पुंजाराम पवार',
      role: 'सदस्य',
      image: sadasya6Image,
      phone: '9373484259'
    },
    {
      name: 'श्री. योगेश अशोकराव साळुंके',
      role: 'सदस्य',
      image: sadasya7Image,
      phone: '8605642777 / 9130343177'
    },
    {
      name: 'सौ. संगिता संजय सागर',
      role: 'सदस्य',
      image: sadasya8Image,
      phone: '9881372521'
    },
    {
      name: 'सौ.रत्ना बाळासाहेब माळी',
      role: 'सदस्य',
      image: sadasya9Image,
      phone: '9923583049'
    },
    {
      name: 'श्री. सुरेश संपतराव वक्टे',
      role: 'सदस्य',
      image: sadasya10Image,
      phone: '7741056099'
    },
    {
      name: 'सौ. सुनिता पंडितराव सलादे',
      role: 'सदस्य',
      image: sadasya11Image,
      phone: '8788604246'
    },
    {
      name: 'श्री. अमोल बाळासाहेब माळी',
      role: 'सदस्य',
      image: sadasya12Image,
      phone: '9763326715'
    },
    {
      name: 'श्रीमती. मंजुळाबाई भास्कर निमकर',
      role: 'सदस्य',
      image: sadasya13Image,
      phone: '9067314090'
    },
    {
      name: 'सौ. भागुबाई साहेबराव बिन्नर',
      role: 'सदस्य',
      image: sadasya14Image,
      phone: '7038114953'
    },
    {
      name: 'श्री. योगेश सुकलाल माळी',
      role: 'ग्रामपंचायत अधिकारी',
      image: gramsevakImage,
      phone: '9673796550'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Heading with horizontal lines */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-teal-600"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mx-6 tracking-wide">
              नेतृत्व
            </h2>
            <div className="flex-1 h-0.5 bg-gradient-to-l from-transparent via-teal-400 to-teal-600"></div>
          </div>

          {/* Descriptive Paragraph */}
          <p className="text-lg md:text-xl text-center text-gray-700 mb-16 max-w-3xl mx-auto leading-relaxed">
            आमचे आदरणीय सरपंच नेतृत्व समर्पण, प्रामाणिकपणा आणि विकासाच्या दृष्टिकोनाने करतात.
          </p>
          
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {/* Left Column - Sarpanch Card */}
            <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
              <div className="p-2 bg-gradient-to-br from-teal-50 to-blue-50">
                <div className="bg-white rounded-lg p-4">
                  <div className="mb-6 overflow-hidden rounded-lg shadow-md">
                    <img 
                      src={sarpanch.image} 
                      alt={sarpanch.role} 
                      className="w-full h-[400px] object-cover object-center hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      style={{ imageRendering: 'auto' }}
                    />
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
                      {sarpanch.name}
                    </h3>
                    <div className="inline-block px-4 py-1 bg-teal-100 rounded-full mb-2">
                      <p className="text-lg font-semibold text-teal-800">
                        {sarpanch.role}
                      </p>
                    </div>
                    {sarpanch.phone && (
                      <div className="flex items-center justify-center gap-2 text-gray-700 mt-3">
                        <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <p className="text-base font-medium">{sarpanch.phone}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Leadership Description Block with beautiful design */}
            <div className="bg-gradient-to-br from-blue-600 via-teal-600 to-teal-700 rounded-xl shadow-xl p-8 md:p-10 flex items-center border border-teal-500 relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24"></div>
              
              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-12 bg-white rounded-full shadow-lg"></div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">आमचे नेतृत्व</h3>
                </div>
                <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-20">
                  <p className="text-white text-lg md:text-xl leading-relaxed text-left font-medium drop-shadow-md">
                    गावाच्या सर्वांगीण विकासासाठी, शेतकऱ्यांच्या प्रगतीसाठी, महिला बालकांच्या कल्याणासाठी तसेच सामाजिक ऐक्य राखण्यासाठी आमचे सरपंच नेहमीच पुढाकार घेतात. ग्रामस्थांच्या सक्रिय सहभागाने, पंचायत प्रगती आणि एकतेसाठी काम करते.
                  </p>
                </div>
                <div className="pt-4 flex items-center gap-2">
                  <div className="w-8 h-0.5 bg-white shadow-md"></div>
                  <div className="w-2 h-2 bg-white rounded-full shadow-lg"></div>
                  <div className="w-16 h-0.5 bg-white shadow-md"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Upsarpanch Card */}
          <div className="mt-12">
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
              <div className="p-2 bg-gradient-to-br from-teal-50 to-blue-50">
                <div className="bg-white rounded-lg p-4">
                  <div className="mb-6 overflow-hidden rounded-lg shadow-md">
                    <img 
                      src={upsarpanch.image} 
                      alt={upsarpanch.role} 
                      className="w-full h-[350px] object-cover object-center hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      style={{ imageRendering: 'auto' }}
                    />
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-2">
                      {upsarpanch.name}
                    </h3>
                    <div className="inline-block px-4 py-1 bg-teal-100 rounded-full mb-2">
                      <p className="text-base font-semibold text-teal-800">
                        {upsarpanch.role}
                      </p>
                    </div>
                    {upsarpanch.phone && (
                      <div className="flex items-center justify-center gap-2 text-gray-700 mt-3">
                        <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <p className="text-sm font-medium">{upsarpanch.phone}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Team Members Section */}
          <div className="mt-24 md:mt-32">
            <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
              सदस्य
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {teamMembers.map((member, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.role} 
                      className="w-full h-[350px] object-cover object-center hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                      style={{ imageRendering: 'auto' }}
                    />
                  </div>
                  <div className="p-6 text-center space-y-2">
                    <h3 className="text-lg md:text-xl font-bold text-blue-800 mb-2">
                      {member.name}
                    </h3>
                    <div className="inline-block px-3 py-1 bg-teal-100 rounded-full mb-1">
                      <p className="text-sm font-semibold text-teal-800">
                        {member.role}
                      </p>
                    </div>
                    {member.phone && (
                      <div className="flex items-center justify-center gap-2 text-gray-700 mt-3">
                        <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <p className="text-xs font-medium">{member.phone}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
