import { useState, FormEvent } from 'react';
import { Calendar, Send } from 'lucide-react';
import { submitBooking, BookingSubmission } from '../lib/supabase';

const Booking = () => {
  const [formData, setFormData] = useState<BookingSubmission>({
    name: '',
    phone: '',
    date: '',
    event_type: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const eventTypes = [
    'Wedding',
    'Corporate Event',
    'Birthday Party',
    'Anniversary',
    'Baby Shower',
    'Graduation',
    'Other Celebration',
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await submitBooking(formData);
      setSubmitStatus('success');
      setFormData({ name: '', phone: '', date: '', event_type: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
      console.error('Error submitting booking form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <Calendar className="h-16 w-16 text-pink-400" />
            </div>
            <h1 className="text-5xl md:text-6xl font-playfair font-bold text-pink-400 mb-6">
              Book Your Event
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Let's discuss your vision and create something beautiful together
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-900/10 to-transparent border border-pink-900/20 rounded-2xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-pink-400 font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-pink-900/30 rounded-lg text-white placeholder-gray-500 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-colors"
                    placeholder="Jane Smith"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-pink-400 font-medium mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-pink-900/30 rounded-lg text-white placeholder-gray-500 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block text-pink-400 font-medium mb-2">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 bg-black/30 border border-pink-900/30 rounded-lg text-white focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="event_type" className="block text-pink-400 font-medium mb-2">
                    Event Type *
                  </label>
                  <select
                    id="event_type"
                    name="event_type"
                    value={formData.event_type}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-pink-900/30 rounded-lg text-white focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-colors"
                  >
                    <option value="" className="bg-black">
                      Select event type
                    </option>
                    {eventTypes.map((type) => (
                      <option key={type} value={type} className="bg-black">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-pink-400 font-medium mb-2">
                  Tell Us About Your Vision
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 bg-black/30 border border-pink-900/30 rounded-lg text-white placeholder-gray-500 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-colors resize-none"
                  placeholder="Share details about your event, color preferences, style, number of guests, or any specific requirements..."
                />
              </div>

              <div className="bg-pink-500/10 border border-pink-500/30 rounded-lg p-4">
                <p className="text-gray-300 text-sm leading-relaxed">
                  <strong className="text-pink-400">Note:</strong> This is a consultation request.
                  Our team will review your details and contact you within 24 hours to discuss
                  availability, pricing, and finalize your booking.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-4 bg-pink-500 hover:bg-pink-600 text-white rounded-lg font-medium text-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <span>Submit Booking Request</span>
                    <Send className="h-5 w-5" />
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="p-6 bg-green-500/10 border border-green-500/30 rounded-lg text-center animate-fade-in">
                  <p className="text-green-400 font-semibold text-lg mb-2">
                    Booking Request Received!
                  </p>
                  <p className="text-gray-300 text-sm">
                    Thank you for choosing Bloom & Bliss. We'll contact you within 24 hours
                    to discuss your event details and confirm availability.
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-center animate-fade-in">
                  Something went wrong. Please try again or contact us directly.
                </div>
              )}
            </form>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-pink-500/5 rounded-lg">
              <p className="text-pink-400 font-semibold mb-1">Quick Response</p>
              <p className="text-gray-400 text-sm">24-hour reply guarantee</p>
            </div>
            <div className="p-4 bg-pink-500/5 rounded-lg">
              <p className="text-pink-400 font-semibold mb-1">Free Consultation</p>
              <p className="text-gray-400 text-sm">No obligation to book</p>
            </div>
            <div className="p-4 bg-pink-500/5 rounded-lg">
              <p className="text-pink-400 font-semibold mb-1">Flexible Options</p>
              <p className="text-gray-400 text-sm">Customized to your needs</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
