import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 px-6 bg-background-light border-y border-border-light">
      <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 relative">
          <div className="absolute -inset-4 bg-primary/20 rounded-2xl rotate-3 blur-md"></div>
          <img 
            alt="Professional handyman measuring drywall with precision tools" 
            className="relative w-full aspect-[4/3] object-cover rounded-2xl shadow-xl border border-border-light grayscale-[20%]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUmhSJ6LrVmLaB5U628TjM8pn4vBJYjpVySyG9khMtUxiPae-Wl9ZgmHjFp1H9c-D0yqyZv3gz8FBA6PLvttnjnbOU-oKx96t7dceS3pVCWCo6BF19Bph5e3_yZDqzvMcm8Atb6Od5O2c1X7nLD7ihPc7mCW2R6eQlZRGxawzUTmP7KSoBoh_CZGFwHe6dNKl5UII_IpuPVupiDhSwdiTwESzHHMikXuD4d12FFG6KcW94I8aG69QOGvSsIeSQ1bXUrupwBOSpxCLb" 
          />
          <div className="absolute -bottom-6 -right-6 bg-surface-light p-4 rounded-xl border border-border-light shadow-lg flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-full text-primary border border-primary/10">
              <span className="material-symbols-outlined">workspace_premium</span>
            </div>
            <div>
              <p className="text-text-main font-bold text-lg">10+ שנות ניסיון</p>
              <p className="text-text-muted text-xs">איכות ללא פשרות</p>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
            <span className="w-8 h-[2px] bg-primary"></span>
            <span>קצת עליי</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-text-main leading-tight">
            אנחנו הופכים את החזון שלך <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary to-orange-400">למציאות בשטח</span>
          </h2>
          <p className="text-text-muted text-lg leading-relaxed">
            שמי [שם בעל העסק], ואני מתמחה בעבודות גבס ושיפוצים כבר מעל לעשור. הגישה שלי היא פשוטה: כל בית הוא כמו הבית שלי. אני מקפיד על עבודה נקייה, חומרים איכותיים בלבד, וגימור ברמה הגבוהה ביותר.
          </p>
          <p className="text-text-muted text-lg leading-relaxed">
            בין אם מדובר בתיקון קטן או בעיצוב סלון מחדש, אני כאן כדי לתת שירות אדיב, מקצועי ובמחיר הוגן.
          </p>
          <ul className="flex flex-col gap-3 mt-2">
            {[
              "עמידה בלוחות זמנים",
              "שמירה על סביבת עבודה נקייה",
              "אחריות מלאה על העבודה"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-text-main">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;