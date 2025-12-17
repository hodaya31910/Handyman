import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full py-12 md:py-20 px-6 flex justify-center">
      <div className="max-w-[1280px] w-full bg-background-light rounded-xl overflow-hidden relative min-h-[560px] flex items-center justify-center p-8 text-center group border border-border-light shadow-xl">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background-light via-background-light/90 to-background-light/50 z-10"></div>
          <img 
            alt="Close up of construction worker plastering a wall smoothly" 
            className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700 grayscale-[30%]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQ1acOuiCi8E27sKCSHAikG5k-1m9EPEX1yJ05flhfFUYcu546sOgQISoShSS_2xLTym2jgUzBIBgFMubb8CJowgfIYj11v4PVFJSGpDGMgkI1Bbph_tEOjwEXkK4VkYjwD-hF8Sr2bazIHvXTf3uGfiofLSpMR-A6IXxJNv3Fx-m5_iBU1do1x4JEimJZ7rA2F9HK0luJSlW87lbF9fugyZ2r74GEQRzNGm9n0enawBCNfe-yXCkUcRezpjv2DWsX3EN0vpo-CQ-g" 
          />
        </div>
        <div className="relative z-20 flex flex-col gap-6 max-w-3xl items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold backdrop-blur-sm">
            <span className="material-symbols-outlined text-[18px]">verified</span>
            <span>שירות מקצועי ואמין ללא פשרות</span>
          </div>
          <h1 className="text-text-main text-4xl md:text-6xl font-black leading-[1.1] tracking-tight drop-shadow-lg">
            עבודות גבס ותיקונים <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">ברמה הגבוהה ביותר</span>
          </h1>
          <p className="text-text-muted text-lg md:text-xl font-normal max-w-2xl leading-relaxed">
            מומחיות, דיוק ומקצועיות בכל עבודה. החל מתיקונים קטנים, תליית אביזרים ועד הנמכות תקרה ועיצובים מורכבים בגבס.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full justify-center">
            <a href="#contact" className="flex items-center justify-center h-12 px-8 bg-primary hover:bg-primary-hover text-white text-base font-bold rounded-full transition-all hover:shadow-[0_0_20px_rgba(234,88,12,0.3)]">
              קבל הצעת מחיר
            </a>
            <a href="#gallery" className="flex items-center justify-center h-12 px-8 bg-white/5 hover:bg-white/10 border border-border-light text-text-main text-base font-bold rounded-full backdrop-blur-sm transition-all">
              צפה בעבודות
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;