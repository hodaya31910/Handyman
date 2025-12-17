import React from 'react';

const servicesData = [
  {
    icon: 'grid_view',
    title: 'עבודות גבס',
    description: 'בניית קירות, הנמכות תקרה, קרניזים, נישות מעוצבות לטלוויזיה ופתרונות אחסון.'
  },
  {
    icon: 'brush',
    title: 'צבע ושפכטל',
    description: 'צביעה מקצועית של דירות ומשרדים, החלקת קירות בשפכטל אמריקאי ותיקוני טיח.'
  },
  {
    icon: 'handyman',
    title: 'תיקונים כלליים',
    description: 'הנדימן לכל מטרה: תליית מדפים, וילונות, טלוויזיות, הרכבת רהיטים ותיקונים קטנים.'
  },
  {
    icon: 'graphic_eq',
    title: 'תקרות אקוסטיות',
    description: 'פתרונות אקוסטיים מתקדמים למשרדים וחללים מסחריים להפחתת רעשים.'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 px-6 flex justify-center bg-background-page">
      <div className="max-w-[960px] w-full flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-text-main text-3xl md:text-4xl font-bold">השירותים שלנו</h2>
          <p className="text-text-muted text-lg max-w-2xl">פתרונות מקיפים לבית ולמשרד עם דגש על גימור מושלם, נקיון ועמידה בלוחות זמנים.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {servicesData.map((service, index) => (
            <div key={index} className="flex flex-col gap-4 rounded-xl border border-border-light bg-surface-light p-6 hover:border-primary/50 hover:shadow-lg transition-all group">
              <div className="size-12 rounded-full bg-zinc-700/30 flex items-center justify-center text-primary border border-border-light group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">{service.icon}</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-text-main text-lg font-bold group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;