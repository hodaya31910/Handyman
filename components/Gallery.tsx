import React from 'react';

const galleryItems = [
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMWnAqTP7eygHqzCCgAmWNJF6e16NSAqpU5o4GM4VnleTE3mC18Dhgwisauao-DxANPuU5VGkNbgrNBVxufzsJchRs438o8fQs7cu6iqJD_vScuuZ0K3EhaHVDBkytLcVj9qt8cotn505p5eAdsYPQkFeWrI0tlAUcV27GD4OTnqkKJHe1nhx6eO4g1sbN3mmzCyK4qnnLyKaRnBYpyoA4g8fzMcS-FsS6_qZ6_Pd2_iI9qqiXHkq-4vQGAoMDNeZPecItWyu_vVCp",
    tag: "סלון יוקרתי",
    icon: "light_mode",
    title: "תקרות צפות ותאורה",
    description: "שדרוג חלל הסלון באמצעות הנמכת תקרה צפה במראה מודרני, שילוב תאורת לד נסתרת ליצירת אווירה, ושימוש בפרופילי ניתוק למראה יוקרתי ונקי.",
    tags: ["פרופיל ניתוק", "תאורת אווירה"]
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCm9QSBqVfjVy3k-coCINZhYi8T8gxjayu_AZhjlFMDyySmi9LnpA3fNEiP5zUInlUbArolu5LMTXSUhtHnKyr5zS_XtNSs-e2ZZRkOp2o_VsRGNl2fXHHr6FGHeuFfsek7J8DqysYbrLtX4U0ZWKDW-Q_JJVKXPGo46Tbybs7p9bxGHJ0qijUZ4wiqIu1UDZEDNk9rzZJ4hgkyT93t3ZV9S-5YyszG_YoKxyUIN7kdU1BdmP-ykiFWHusD5QJkRMNsP-8qV5loA8mY",
    tag: "עיצוב פנים",
    icon: "shelves",
    title: "נישות וספריות גבס",
    description: "תכנון וביצוע של מזנוני גבס וספריות מעוצבות. פתרון אסתטי ופרקטי המשתלב כחלק אינטגרלי מהקיר, עם אפשרות לשילוב עץ וזכוכית.",
    tags: ["שפכטל אמריקאי", "גימור צבע"]
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnUUL_MgWcRFfHimgQ-ZiONGsUJ2t2gzlPh3DUQh-UazMwivDMbP2ecoN5b2q7nOSQ-RCwnKi5MdNWO_INo0fyr8Ote4dPVvBH-3wPk_nsEcIpKITo_EXhSeq_5PutOuznPsefC4mhrG5EVg5ONAojmNxRfXV6X1DYljZwwL1SLSGWxkO_oOoBu0-3xS5aDlixQBmwrUc6LIjH7V6Y0aYrbNFNaAcJISFJZjG47ml8KZEvYVblz0Hmj7lK-7rEjm1iRH97KAm01_QM",
    tag: "חלוקת חלל",
    icon: "meeting_room",
    title: "מחיצות ועיצוב משרדים",
    description: "חלוקה מחדש של חללים באמצעות קירות גבס, תוך הקפדה על בידוד אקוסטי ברמה גבוהה. פתרון מהיר ונקי ליצירת חדרי עבודה ומשרדים.",
    tags: ["בידוד אקוסטי", "בנייה ירוקה"]
  }
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 px-6 bg-background-page relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-orange-900/30 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] bg-rose-900/20 rounded-full blur-[80px]"></div>
      </div>
      <div className="max-w-[1200px] mx-auto relative z-10 flex flex-col gap-16">
        <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold tracking-wide backdrop-blur-sm">
            <span className="material-symbols-outlined text-lg">design_services</span>
            <span>עיצובים מודרניים בהתאמה אישית</span>
          </div>
          <h2 className="text-text-main text-4xl md:text-5xl font-black tracking-tight leading-tight">
            גלריית <span className="text-primary">עבודות גבס</span>
          </h2>
          <p className="text-text-muted text-lg md:text-xl leading-relaxed">
            התרשמו ממגוון פרויקטים של עיצוב בגבס בסטנדרט הגבוה ביותר. 
            אנו מתמחים ביצירת חללים מעוצבים המשלבים פונקציונליות ואסתטיקה, תוך הקפדה על גימור מושלם ושימוש בחומרים איכותיים.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <div key={index} className="group relative bg-surface-light rounded-3xl overflow-hidden border border-border-light hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10">
              <div className="relative h-72 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-surface-light via-transparent to-transparent z-10 opacity-90"></div>
                <img 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                  src={item.image} 
                />
                <div className="absolute top-4 right-4 z-20">
                  <span className="px-3 py-1 bg-zinc-900/80 backdrop-blur-md text-text-main text-xs font-bold rounded-lg border border-border-light shadow-sm">{item.tag}</span>
                </div>
              </div>
              <div className="p-6 flex flex-col gap-3 relative -mt-12 z-20 bg-surface-light rounded-t-3xl border-t border-transparent group-hover:border-primary/10 transition-colors">
                <div className="size-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 mb-2 group-hover:rotate-6 transition-transform">
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-text-main">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <ul className="flex flex-wrap gap-2 mt-auto">
                  {item.tags.map((tag, i) => (
                    <li key={i} className="text-xs font-medium text-primary bg-primary/10 border border-primary/20 px-2 py-1 rounded">{tag}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a href="#contact" className="inline-flex items-center justify-center gap-2 text-text-main bg-surface-light hover:bg-zinc-800 hover:text-primary border border-border-light shadow-sm hover:shadow-md px-8 py-3 rounded-full font-bold transition-all group">
            <span>קבל הצעת מחיר לפרויקט גבס</span>
            <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;