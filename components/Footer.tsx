import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background-light border-t border-border-light pt-12 pb-8 px-6">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <span className="material-symbols-outlined text-sm">handyman</span>
          </div>
          <span className="text-text-main font-bold text-lg">הנדימן ואיש גבס</span>
        </div>
        <div className="flex flex-wrap justify-center gap-8 text-sm text-text-muted">
          <a href="#" className="hover:text-primary transition-colors">תקנון</a>
          <a href="#" className="hover:text-primary transition-colors">הצהרת נגישות</a>
          <a href="#" className="hover:text-primary transition-colors">מדיניות פרטיות</a>
        </div>
        <div className="text-text-muted text-sm">
          © 2024 כל הזכויות שמורות
        </div>
      </div>
    </footer>
  );
};

export default Footer;