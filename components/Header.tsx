import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const menuItems = [
    { label: 'שירותים', href: '#services' },
    { label: 'אודות', href: '#about' },
    { label: 'גלריה', href: '#gallery' },
    { label: 'צור קשר', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background-light/90 backdrop-blur-md border-b border-border-light shadow-sm">
      <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <span className="material-symbols-outlined">handyman</span>
          </div>
          <h2 className="text-text-main text-xl font-bold tracking-tight">הנדימן ואיש גבס</h2>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a 
              key={item.label}
              href={item.href} 
              className="text-text-main hover:text-primary transition-colors text-sm font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a 
          href="#contact" 
          className="hidden sm:flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary hover:bg-primary-hover transition-colors text-white text-sm font-bold shadow-lg shadow-primary/20"
        >
          <span className="truncate">הזמן שיחה</span>
        </a>

        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMenu}
          className="md:hidden text-text-main hover:text-primary p-1"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background-light border-b border-border-light animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col p-4 gap-2">
            {menuItems.map((item) => (
              <a 
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-text-main hover:text-primary hover:bg-surface-light p-3 rounded-lg transition-colors text-base font-medium"
              >
                {item.label}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-center w-full h-12 bg-primary hover:bg-primary-hover transition-colors text-white text-base font-bold rounded-xl shadow-lg"
            >
              הזמן שיחה
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;