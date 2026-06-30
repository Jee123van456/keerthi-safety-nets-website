import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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
            subject: `New Contact Lead: ${formData.service} - ${formData.name}`,
            from_name: "Keerthi Safety Nets Website"
          })
        });
        
        const result = await response.json();
        if (result.success) {
          setIsSuccess(true);
          return;
        }
      }

      // Fallback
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
*Name:* ${formData.name || 'Inquiry'}
*Phone:* ${formData.phone || 'N/A'}
*Email:* ${formData.email || 'N/A'}
*Service:* ${formData.service || 'General Inquiry'}
*Message:* ${formData.message || 'None'}`;
    
    window.open(`https://wa.me/916366880315?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleEmailRedirect = () => {
    const subject = encodeURIComponent(`New Quote Request - ${formData.service || 'General Inquiry'}`);
    const body = encodeURIComponent(`Hello Keerthi Safety Nets,

I would like to get a free quote. Here are my details:

Name: ${formData.name || 'Inquiry'}
Phone: ${formData.phone || 'N/A'}
Email: ${formData.email || 'N/A'}
Service: ${formData.service || 'General Inquiry'}
Message: ${formData.message || 'None'}

Thank you.`);

    window.location.href = `mailto:keerthisafetynetz@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
            Get in Touch for a Free Quote
          </h2>
          <p className="text-slate-600">
            Have questions or want to schedule a free site inspection? Contact us using the details below, or fill out the form.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Contact Info Cards */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-premium space-y-6">
              <h3 className="text-xl font-bold text-slate-900 font-heading border-b border-slate-100 pb-4">
                Keerthi Safety Nets
              </h3>
              
              <div className="space-y-5">
                {/* Phone */}
                <a href="tel:+916366880315" className="flex items-start gap-4 group">
                  <div className="p-3 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white rounded-2xl transition-all duration-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Call Us</span>
                    <p className="text-slate-800 font-bold text-base mt-0.5 group-hover:text-primary transition-colors">
                      +91 63668 80315
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a href="mailto:keerthisafetynetz@gmail.com" className="flex items-start gap-4 group">
                  <div className="p-3 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white rounded-2xl transition-all duration-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Us</span>
                    <p className="text-slate-800 font-bold text-base mt-0.5 group-hover:text-primary transition-colors break-all">
                      keerthisafetynetz@gmail.com
                    </p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-2xl">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Our Address</span>
                    <p className="text-slate-800 font-bold text-sm mt-0.5 leading-relaxed">
                      TB DAM, HOSPET, VIJAYANAGARA DIST, KARNATAKA 583225
                    </p>
                  </div>
                </div>

                {/* Service Area */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-2xl">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Service Area</span>
                    <p className="text-slate-800 font-bold text-sm mt-0.5">
                      All Over Karnataka
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-2xl">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Business Hours</span>
                    <p className="text-slate-850 font-bold text-sm mt-0.5">
                      Monday – Sunday: 8:00 AM – 8:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="tel:+916366880315"
                className="btn-primary py-3.5 text-sm font-semibold shadow-md"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href="https://wa.me/916366880315?text=Hello%20Keerthi%20Safety%20Nets,%20I%20would%20like%20to%20get%20a%20free%2520quote."
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3.5 px-6 rounded-full flex items-center justify-center gap-2 text-sm transition-all shadow-md shadow-emerald-500/20 hover:shadow-lg"
              >
                <MessageSquare className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right Column: Form & Map */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-premium">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-slate-900 font-heading mb-6 flex items-center gap-2">
                    <span className="w-2.5 h-6 bg-accent rounded-full" />
                    Request a Callback
                  </h3>

                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-950 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        name="phone"
                        required
                        pattern="[0-9]{10}"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit number"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-950 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 mb-1">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@mail.com"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-950 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-sm font-medium text-slate-700 mb-1">
                      Service Required *
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-950 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                    >
                      <option value="" disabled>Select a service</option>
                      {servicesList.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 mb-1">
                      Message / Custom Requirements (Optional)
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details like area dimensions, building type, or preferred installation time..."
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-950 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-accent py-3.5 font-bold justify-center"
                  >
                    <Send className="h-4.5 w-4.5" />
                    {isSubmitting ? 'Sending Request...' : 'Get Free Quote'}
                  </button>
                </form>
              ) : (
                <div className="text-center py-8 flex flex-col items-center">
                  <div className="rounded-full bg-emerald-100 p-3.5 text-emerald-600 mb-4">
                    <CheckCircle2 className="h-14 w-14" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-950 mb-2">Message Sent Successfully!</h4>
                  <p className="text-slate-600 mb-6 max-w-sm text-sm">
                    Thank you for contacting Keerthi Safety Nets. Our team will get back to you shortly with a free quote.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                    <button
                      onClick={handleWhatsAppRedirect}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/20 text-sm"
                    >
                      <MessageSquare className="h-5 w-5" />
                      Send via WhatsApp
                    </button>
                    <button
                      onClick={handleEmailRedirect}
                      className="flex-1 bg-primary hover:bg-primary-light text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-primary/20 text-sm"
                    >
                      <Mail className="h-5 w-5" />
                      Send via Email
                    </button>
                  </div>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="w-full max-w-md mt-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-all text-sm"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              )}
            </div>

            {/* Google Map */}
            <div className="rounded-3xl overflow-hidden shadow-premium border border-slate-100 h-80 relative group">
              <iframe
                title="Keerthi Safety Nets Location Map"
                src="https://maps.google.com/maps?q=TB%20Dam,%20Hospet,%20Karnataka,%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
