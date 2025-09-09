import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HelpSupport: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('faq');
  const [contactForm, setContactForm] = useState({
    subject: '',
    message: '',
    priority: 'medium'
  });

  const faqs = [
    {
      question: "How do I create a new task?",
      answer: "Click the 'Add New Task' button on your dashboard, fill in the task details including title, description, priority, and due date, then click 'Save Task'."
    },
    {
      question: "How can I edit or delete a task?",
      answer: "In the task table, click the 'Edit' button to modify a task or the 'Delete' button to remove it. You can also click on a task to view its details."
    },
    {
      question: "How do I change my password?",
      answer: "Go to Profile Settings from the user dropdown menu, click 'Edit Profile', and update your password in the Security section."
    },
    {
      question: "Can I filter or search my tasks?",
      answer: "Yes, you can filter tasks by status, priority, or due date. Use the search bar to find specific tasks by title or description."
    },
    {
      question: "How do I log out of my account?",
      answer: "Click on your profile picture in the sidebar and select 'Logout' from the dropdown menu."
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement contact form submission
    console.log('Contact form submitted:', contactForm);
    alert('Your message has been sent! We\'ll get back to you soon.');
    setContactForm({ subject: '', message: '', priority: 'medium' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate('/home')}
            className="p-2 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-3xl font-bold text-white">Help & Support</h1>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('faq')}
            className={`px-6 py-3 rounded-xl transition-all duration-300 ${
              activeTab === 'faq' 
                ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg' 
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            FAQ
          </button>
          <button
            onClick={() => setActiveTab('contact')}
            className={`px-6 py-3 rounded-xl transition-all duration-300 ${
              activeTab === 'contact' 
                ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg' 
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            Contact Us
          </button>
          <button
            onClick={() => setActiveTab('guides')}
            className={`px-6 py-3 rounded-xl transition-all duration-300 ${
              activeTab === 'guides' 
                ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg' 
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            User Guides
          </button>
        </div>

        {/* Content */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-8">
          
          {/* FAQ Tab */}
          {activeTab === 'faq' && (
            <div>
              <h2 className="text-2xl font-semibold text-white mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-white/5 rounded-xl border border-white/10 p-6">
                    <h3 className="text-lg font-medium text-white mb-3">{faq.question}</h3>
                    <p className="text-white/70 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact Tab */}
          {activeTab === 'contact' && (
            <div>
              <h2 className="text-2xl font-semibold text-white mb-6">Contact Support</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Contact Form */}
                <div>
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div>
                      <label className="block text-teal-300 text-sm font-medium mb-2">Subject</label>
                      <input
                        type="text"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal-400"
                        placeholder="Brief description of your issue"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-teal-300 text-sm font-medium mb-2">Priority</label>
                      <select
                        value={contactForm.priority}
                        onChange={(e) => setContactForm({...contactForm, priority: e.target.value})}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-teal-300 text-sm font-medium mb-2">Message</label>
                      <textarea
                        value={contactForm.message}
                        onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                        rows={6}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none"
                        placeholder="Please describe your issue in detail..."
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl hover:from-teal-600 hover:to-cyan-600 transition-all duration-300 shadow-lg"
                    >
                      Send Message
                    </button>
                  </form>
                </div>

                {/* Contact Information */}
                <div className="space-y-6">
                  <div className="bg-white/5 rounded-xl border border-white/10 p-6">
                    <h3 className="text-lg font-medium text-white mb-4">Get in Touch</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                        <span className="text-white">support@taskmanager.com</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white">24/7 Online Support</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white">Response within 24 hours</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-xl border border-white/10 p-6">
                    <h3 className="text-lg font-medium text-white mb-4">Quick Links</h3>
                    <div className="space-y-2">
                      <button className="block w-full text-left text-teal-300 hover:text-teal-200 transition-colors">
                        Report a Bug
                      </button>
                      <button className="block w-full text-left text-teal-300 hover:text-teal-200 transition-colors">
                        Feature Request
                      </button>
                      <button className="block w-full text-left text-teal-300 hover:text-teal-200 transition-colors">
                        Account Issues
                      </button>
                      <button className="block w-full text-left text-teal-300 hover:text-teal-200 transition-colors">
                        Technical Support
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* User Guides Tab */}
          {activeTab === 'guides' && (
            <div>
              <h2 className="text-2xl font-semibold text-white mb-6">User Guides</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                <div className="bg-white/5 rounded-xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">Getting Started</h3>
                  <p className="text-white/70 text-sm">Learn the basics of task management and navigation</p>
                </div>

                <div className="bg-white/5 rounded-xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">Task Management</h3>
                  <p className="text-white/70 text-sm">Advanced tips for organizing and prioritizing tasks</p>
                </div>

                <div className="bg-white/5 rounded-xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">Profile & Settings</h3>
                  <p className="text-white/70 text-sm">Customize your account and preferences</p>
                </div>

                <div className="bg-white/5 rounded-xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">Troubleshooting</h3>
                  <p className="text-white/70 text-sm">Common issues and how to resolve them</p>
                </div>

                <div className="bg-white/5 rounded-xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">Keyboard Shortcuts</h3>
                  <p className="text-white/70 text-sm">Speed up your workflow with hotkeys</p>
                </div>

                <div className="bg-white/5 rounded-xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm1 2a1 1 0 000 2h6a1 1 0 100-2H7zm6 7a1 1 0 011 1v3a1 1 0 11-2 0v-3a1 1 0 011-1zm-3 3a1 1 0 100 2h.01a1 1 0 100-2H10zm-4 1a1 1 0 011-1h.01a1 1 0 110 2H7a1 1 0 01-1-1zm1-4a1 1 0 100 2h.01a1 1 0 100-2H7zm2 0a1 1 0 100 2h.01a1 1 0 100-2H9zm2 0a1 1 0 100 2h.01a1 1 0 100-2H11z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">API Documentation</h3>
                  <p className="text-white/70 text-sm">For developers integrating with our platform</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HelpSupport;
