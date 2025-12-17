import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'אנא הזן שם מלא';
    }

    // Phone validation
    const phoneRegex = /^[\d\-\+]{9,15}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'אנא הזן מספר טלפון';
    } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'מספר טלפון לא תקין';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'אנא הזן כתובת אימייל';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'כתובת אימייל לא תקינה';
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'אנא הזן הודעה';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    
    // Clear error when typing
    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (validate()) {
      // Simulate API call
      setTimeout(() => {
        setSubmitStatus('success');
        setIsSubmitting(false);
        setFormData({ name: '', phone: '', email: '', message: '' });
        
        // Reset status to idle after 5 seconds to allow new submission if needed
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }, 1500);
    } else {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 px-6 bg-background-light relative overflow-hidden border-t border-border-light">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        <div className="flex flex-col justify-center gap-8">
          <div>
            <h2 className="text-4xl font-bold text-text-main mb-4">בואו נדבר על <br/><span className="text-primary">הפרויקט הבא שלך</span></h2>
            <p className="text-text-muted text-lg">
              מלאו את הטופס ונחזור אליכם בהקדם עם הצעת מחיר ללא התחייבות.
              או התקשרו אלינו ישירות לשיחה מיידית.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-light border border-border-light shadow-sm hover:border-primary/30 transition-colors">
              <div className="bg-primary/10 p-3 rounded-full text-primary border border-primary/20">
                <span className="material-symbols-outlined">call</span>
              </div>
              <div>
                <p className="text-sm text-text-muted">טלפון</p>
                <p className="text-lg font-bold text-text-main">050-123-4567</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-light border border-border-light shadow-sm hover:border-primary/30 transition-colors">
              <div className="bg-primary/10 p-3 rounded-full text-primary border border-primary/20">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div>
                <p className="text-sm text-text-muted">אימייל</p>
                <p className="text-lg font-bold text-text-main">info@handyman-expert.co.il</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-light border border-border-light shadow-sm hover:border-primary/30 transition-colors">
              <div className="bg-primary/10 p-3 rounded-full text-primary border border-primary/20">
                <span className="material-symbols-outlined">map</span>
              </div>
              <div>
                <p className="text-sm text-text-muted">אזורי שירות</p>
                <p className="text-lg font-bold text-text-main">גוש דן, השרון והסביבה</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface-light p-8 rounded-2xl border border-border-light shadow-xl">
          {submitStatus === 'success' ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-10 animate-in fade-in zoom-in duration-300">
              <div className="size-20 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 mb-2">
                <span className="material-symbols-outlined text-4xl">check_circle</span>
              </div>
              <h3 className="text-2xl font-bold text-text-main">הפרטים נשלחו בהצלחה!</h3>
              <p className="text-text-muted">תודה שפנית אלינו. נחזור אליך בהקדם האפשרי.</p>
              <button 
                onClick={() => setSubmitStatus('idle')}
                className="mt-6 px-8 py-3 bg-surface-light border border-border-light hover:bg-zinc-800 text-text-main rounded-full font-medium transition-colors"
              >
                שלח הודעה נוספת
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-text-main">שם מלא <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  id="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="ישראל ישראלי" 
                  className={`w-full bg-background-page border rounded-full h-12 px-5 text-text-main focus:outline-none focus:ring-1 placeholder-zinc-600 transition-colors ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-border-light focus:border-primary focus:ring-primary'}`} 
                />
                {errors.name && <span className="text-red-400 text-xs px-2">{errors.name}</span>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-medium text-text-main">טלפון <span className="text-red-500">*</span></label>
                  <input 
                    type="tel" 
                    id="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="05X-XXXXXXX" 
                    className={`w-full bg-background-page border rounded-full h-12 px-5 text-text-main focus:outline-none focus:ring-1 placeholder-zinc-600 transition-colors ${errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-border-light focus:border-primary focus:ring-primary'}`} 
                  />
                  {errors.phone && <span className="text-red-400 text-xs px-2">{errors.phone}</span>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-text-main">אימייל <span className="text-red-500">*</span></label>
                  <input 
                    type="email" 
                    id="email" 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com" 
                    className={`w-full bg-background-page border rounded-full h-12 px-5 text-text-main focus:outline-none focus:ring-1 placeholder-zinc-600 transition-colors ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-border-light focus:border-primary focus:ring-primary'}`} 
                  />
                  {errors.email && <span className="text-red-400 text-xs px-2">{errors.email}</span>}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-text-main">מה צריך לתקן/לבנות? <span className="text-red-500">*</span></label>
                <textarea 
                  id="message" 
                  rows={4} 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="תאר בקצרה את העבודה הנדרשת..." 
                  className={`w-full bg-background-page border rounded-2xl p-5 text-text-main focus:outline-none focus:ring-1 placeholder-zinc-600 transition-colors ${errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-border-light focus:border-primary focus:ring-primary'}`}
                ></textarea>
                {errors.message && <span className="text-red-400 text-xs px-2">{errors.message}</span>}
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="mt-2 w-full h-12 bg-primary hover:bg-primary-hover disabled:bg-primary/50 disabled:cursor-not-allowed text-white font-bold rounded-full transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/30"
              >
                {isSubmitting ? (
                  <>
                    <span className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    <span>שולח...</span>
                  </>
                ) : (
                  <>
                    <span>שלח פרטים</span>
                    <span className="material-symbols-outlined text-sm">send</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;