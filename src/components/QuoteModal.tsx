import React, { useState } from 'react';
import { X, CheckCircle, MessageSquare, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, selectedService = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: selectedService,
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Update service when modal opens with a preselected service
  React.useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // WEB3FORMS EMAIL INTEGRATION
    // To receive emails, get a free access key from https://web3forms.com/ and paste it below:
    const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE"; 

    try {
      if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE") {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: formData.name,
            phone: formData.phone,
            email: formData.email || "Not Provided",
            service: formData.service,
            message: formData.message || "No custom requirements",
            subject: `New Lead: ${formData.service} - ${formData.name}`,
            from_name: "Keerthi Safety Nets Website"
          })
        });
        
        const result = await response.json();
        if (result.success) {
          setIsSuccess(true);
          return;
        }
      }
      
      // Fallback: If no key is set or API fails, we still show the success screen
      // and allow them to send details via the "Send via Email" or "WhatsApp" buttons.
      setIsSuccess(true);
    } catch (error) {
      console.error("Form submission error:", error);
      setIsSuccess(true); 
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppRedirect = () => {
    const text = `Hello Keerthi Safety Nets, I would like to get a free quote.
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email || 'N/A'}
*Service:* ${formData.service || 'General Inquiry'}
*Message:* ${formData.message || 'None'}`;
    
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/916366880315?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleEmailRedirect = () => {
    const subject = encodeURIComponent(`New Quote Request - ${formData.service}`);
    const body = encodeURIComponent(`Hello Keerthi Safety Nets,

I would like to get a free quote. Here are my details:

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || 'N/A'}
Service: ${formData.service}
Message: ${formData.message || 'None'}

Thank you.`);

    window.location.href = `mailto:keerthisafetynetz@gmail.com?subject=${subject}&body=${body}`;
  };

  const servicesList = [
    'Balcony Safety Nets',
    'Bird Protection Nets',
    'Child Safety Nets',
    'Construction Safety Nets',
    'Duct Area Safety Nets',
    'Coconut Tree Safety Nets',
    'Sports Nets',
    'Industrial Safety Nets',
    'Invisible Grill Solutions',
    'Pet Safety Nets',
    'Other Service',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            {!isSuccess ? (
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Get a Free Quote</h3>
                <p className="text-slate-600 text-sm mb-6">
                  Fill out the form below, and our safety experts will get in touch with you shortly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="modal-name" className="block text-sm font-medium text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="modal-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-950 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-phone" className="block text-sm font-medium text-slate-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="modal-phone"
                        name="phone"
                        required
                        pattern="[0-9]{10}"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-950 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="modal-email" className="block text-sm font-medium text-slate-700 mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        id="modal-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@mail.com"
                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-950 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="modal-service" className="block text-sm font-medium text-slate-700 mb-1">
                      Service Required *
                    </label>
                    <select
                      id="modal-service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-950 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                    >
                      <option value="" disabled>Select a safety net service</option>
                      {servicesList.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="modal-message" className="block text-sm font-medium text-slate-700 mb-1">
                      Message / Requirements (Optional)
                    </label>
                    <textarea
                      id="modal-message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="E.g. Balcony dimensions, specific requirements..."
                      className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-950 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-accent justify-center py-3 font-semibold mt-2"
                  >
                    {isSubmitting ? 'Submitting...' : 'Get Free Quote'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-8 text-center flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="rounded-full bg-emerald-100 p-3 text-emerald-600 mb-4"
                >
                  <CheckCircle className="h-16 w-16" />
                </motion.div>
                <h3 className="text-2xl font-bold text-slate-955 mb-2">Thank You, {formData.name}!</h3>
                <p className="text-slate-600 mb-6 max-w-sm">
                  Your quote request has been received. Our team will contact you within 2 hours.
                </p>

                <div className="w-full space-y-3">
                  <button
                    onClick={handleWhatsAppRedirect}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/20"
                  >
                    <MessageSquare className="h-5 w-5" />
                    Send Details to WhatsApp
                  </button>
                  <button
                    onClick={handleEmailRedirect}
                    className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-primary/20"
                  >
                    <Mail className="h-5 w-5" />
                    Send Details to Email
                  </button>
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({ name: '', phone: '', email: '', service: '', message: '' });
                      onClose();
                    }}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-6 rounded-xl transition-all"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
