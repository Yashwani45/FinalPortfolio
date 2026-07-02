import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useSettings } from '../../context/SettingsContext';
import { Mail, MapPin, Send, MessageSquare, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  const { settings } = useSettings();
  const socialLinks = settings?.socialLinks || {};

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });
  
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.subject || !formData.message) {
      toast.error('Please fill in all form fields.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await axios.post('/api/contact', formData);
      if (res.status === 201) {
        toast.success(res.data.message || 'Message sent successfully!');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          subject: '',
          message: '',
        });
      }
    } catch (err) {
      console.error('Contact submit error:', err);
      toast.error(err.response?.data?.message || 'Failed to submit contact message. Try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full mt-3" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-lg text-sm">
            Feel free to contact me for internship openings, full-time opportunities, or project collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          {/* Left Column: Direct contact info */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-8 glass-card p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-850 shadow-md">
            <div>
              <h3 className="text-lg font-bold text-slate-850 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-indigo-500" />
                Contact Info
              </h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Send an email or message via form, and I will reply within 24 hours.
              </p>
              
              <div className="mt-8 space-y-6">
                {/* Email detail */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/10 text-indigo-500 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Email Me</div>
                    <a
                      href={`mailto:${socialLinks.email || 'yashwanikushwaha1@gmail.com'}`}
                      className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-500"
                    >
                      {socialLinks.email || 'yashwanikushwaha1@gmail.com'}
                    </a>
                  </div>
                </div>

                {/* Location detail */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/10 text-indigo-500 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Location</div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Bhopal, Madhya Pradesh, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social shortcuts */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-start gap-4">
              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              )}
              {socialLinks.github && (
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Contact message form */}
          <div className="lg:col-span-8 glass-card p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-850 shadow-md">
            <h3 className="text-lg font-bold text-slate-850 dark:text-white mb-6">
              Write a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder="Enter first name"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-905 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Enter last name"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-905 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter email address"
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-905 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Enter message subject"
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-905 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Message Description</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Describe your inquiry..."
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-905 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-500/60 text-white font-semibold text-sm cursor-pointer shadow-lg shadow-indigo-600/15 transition-all mt-4"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending inquiry...' : 'Send Inquiry Message'}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
