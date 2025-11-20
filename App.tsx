import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { SectionTitle } from './components/SectionTitle';
import { Button } from './components/Button';
import { SERVICE_CATEGORIES, COURSES, TESTIMONIALS } from './constants';
import { Star, MapPin, Phone, Clock, Mail, Instagram, Facebook, Youtube, MessageCircle, CheckCircle } from 'lucide-react';

function App() {
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${bookingForm.name}! Your appointment request for ${bookingForm.service} has been received. We will confirm shortly.`);
    setBookingForm({
      name: '', email: '', phone: '', service: '', date: '', time: '', message: ''
    });
  };

  return (
    <div className="font-sans text-gray-800 bg-white selection:bg-pink-200">
      <Navbar />

      {/* 1. Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Salon Luxury Background" 
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pink-900/80 via-pink-800/40 to-transparent"></div>
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 tracking-tight drop-shadow-2xl">
            Nazrif <span className="text-pink-300">Unisex</span> Salon
          </h1>
          <p className="font-serif text-xl md:text-3xl text-pink-50 mb-10 tracking-wide font-light">
            Where Beauty, Style & Skill Come Together
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#booking">
              <Button className="text-lg shadow-2xl shadow-pink-500/50">Book an Appointment</Button>
            </a>
            <a href="#academy">
              <Button variant="outline" className="text-lg backdrop-blur-sm">View Academy Courses</Button>
            </a>
          </div>
        </div>
      </section>

      {/* 2. About Us */}
      <section id="about" className="py-20 px-4 md:px-8 bg-glam-light">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-pink-200 rounded-2xl rotate-2 group-hover:rotate-1 transition-all duration-500"></div>
              <img 
                src="https://picsum.photos/600/700?random=10" 
                alt="Inside Nazrif Salon" 
                className="relative rounded-xl shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute bottom-8 right-[-20px] bg-white p-6 rounded-lg shadow-xl max-w-xs border-l-4 border-pink-500 hidden md:block">
                <p className="font-display text-4xl font-bold text-pink-600 mb-1">5+</p>
                <p className="text-gray-600 text-sm uppercase tracking-wider">Years of Excellence in Beauty & Education</p>
              </div>
            </div>
            <div>
              <h3 className="text-pink-600 font-serif font-bold uppercase tracking-widest mb-2">About Us</h3>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Redefining Beauty & <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Empowering Careers</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                At <strong>Nazrif Unisex Salon and Academy</strong>, we believe beauty is an art form. Located in the heart of Virar, we offer a sanctuary where luxury meets expertise. Whether you're looking for a transformative haircut, a relaxing spa day, or a complete bridal makeover, our expert stylists are dedicated to your perfection.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                Beyond our salon services, our <strong>Academy</strong> stands as a beacon for aspiring beauty professionals. We provide industry-leading certification courses in makeup, hair styling, and cosmetology, bridging the gap between talent and professional success.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-pink-500" />
                  <span className="font-medium">Certified Experts</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-pink-500" />
                  <span className="font-medium">Premium Products</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-pink-500" />
                  <span className="font-medium">Hygiene First</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-pink-500" />
                  <span className="font-medium">Unisex Services</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services & Pricing */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Our Premium Services" subtitle="Curated treatments for your hair, skin, and soul" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICE_CATEGORIES.map((category, idx) => (
              <div key={idx} className="bg-pink-50/50 rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300 border border-pink-100">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-white rounded-full text-pink-600 shadow-sm">
                    {category.icon}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-gray-800">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.items.map((item, i) => (
                    <div key={i} className="flex justify-between items-center border-b border-pink-200/60 pb-3 last:border-0 last:pb-0 group cursor-default">
                      <span className="font-sans text-gray-700 group-hover:text-pink-700 transition-colors">{item.name}</span>
                      <span className="font-serif font-bold text-pink-600">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <a href="#booking">
              <Button>Book Your Pampering Session</Button>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Academy Section */}
      <section id="academy" className="py-20 px-4 bg-gray-900 text-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-20"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <SectionTitle title="Nazrif Academy" subtitle="Launch your career in the beauty industry" light />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSES.map((course, idx) => (
              <div key={idx} className="bg-gray-800 rounded-xl overflow-hidden group hover:transform hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-pink-900/50 border border-gray-700">
                <div className="h-48 overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className="bg-pink-600 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">{course.level}</span>
                    <span className="text-gray-400 text-sm flex items-center gap-1"><Clock size={14} /> {course.duration}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold mb-2 text-white">{course.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{course.description}</p>
                  <button className="w-full py-2 border border-pink-500 text-pink-400 hover:bg-pink-600 hover:text-white rounded transition-colors uppercase text-sm tracking-widest font-medium">
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="Our Portfolio" subtitle="Glimpses of our finest work" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
            <div className="col-span-2 row-span-2 relative group overflow-hidden rounded-2xl cursor-pointer">
              <img src="https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?q=80&w=2069&auto=format&fit=crop" alt="Bridal Makeup" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white font-display text-2xl">Bridal Magic</p>
              </div>
            </div>
            <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-2xl cursor-pointer">
              <img src="https://images.unsplash.com/photo-1542273086-ac11130c6126?q=80&w=2069&auto=format&fit=crop" alt="Hair Cut" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-pink-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="col-span-1 row-span-2 relative group overflow-hidden rounded-2xl cursor-pointer">
              <img src="https://images.unsplash.com/photo-1619607146034-5a05296c8f9a?q=80&w=2069&auto=format&fit=crop" alt="Academy Class" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white font-display text-xl">Academy Life</p>
              </div>
            </div>
            <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-2xl cursor-pointer">
              <img src="https://images.unsplash.com/photo-1551572366-32d6c6b04096?q=80&w=2069&auto=format&fit=crop" alt="Nail Art" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="col-span-2 row-span-1 relative group overflow-hidden rounded-2xl cursor-pointer">
              <img src="https://images.unsplash.com/photo-1625139109319-5126918a0d3e?q=80&w=2070&auto=format&fit=crop" alt="Spa" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white font-display text-xl">Relaxation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-20 bg-rose-50 px-4">
        <div className="max-w-5xl mx-auto">
          <SectionTitle title="Client Love" subtitle="What people are saying about Nazrif" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-pink-400 relative">
                <div className="absolute -top-4 left-8 bg-pink-500 text-white p-2 rounded-full">
                  <MessageCircle size={20} />
                </div>
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(item.rating)].map((_, i) => <Star key={i} fill="currentColor" size={16} />)}
                </div>
                <p className="text-gray-600 italic mb-6">"{item.content}"</p>
                <div>
                  <h4 className="font-bold font-display text-gray-900">{item.name}</h4>
                  <p className="text-sm text-pink-500 uppercase tracking-wide">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Booking Section */}
      <section id="booking" className="py-20 bg-[url('https://picsum.photos/1920/1080?blur=10')] bg-cover bg-fixed bg-center relative">
        <div className="absolute inset-0 bg-pink-900/80"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="bg-white/95 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-2xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-2">Book Your Appointment</h2>
            <p className="text-center text-gray-500 mb-8">Step into luxury. Reserve your spot today.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={bookingForm.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none bg-pink-50/30"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={bookingForm.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none bg-pink-50/30"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={bookingForm.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none bg-pink-50/30"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Service Interest</label>
                  <select 
                    name="service"
                    value={bookingForm.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none bg-pink-50/30"
                  >
                    <option value="">Select a Service</option>
                    <option value="Haircut">Hair Cut & Styling</option>
                    <option value="Facial">Facial & Skincare</option>
                    <option value="Makeup">Professional Makeup</option>
                    <option value="Academy">Academy Course Inquiry</option>
                    <option value="Bridal">Bridal Package</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                  <input 
                    type="date" 
                    name="date"
                    value={bookingForm.date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none bg-pink-50/30"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
                  <input 
                    type="time" 
                    name="time"
                    value={bookingForm.time}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none bg-pink-50/30"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message / Special Requests</label>
                <textarea 
                  name="message"
                  rows={3}
                  value={bookingForm.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none bg-pink-50/30"
                  placeholder="Any specific stylist preference or allergies?"
                ></textarea>
              </div>
              <Button className="w-full text-lg shadow-lg" type="submit">Confirm Booking</Button>
            </form>
          </div>
        </div>
      </section>

      {/* 8. Contact & Footer */}
      <footer id="contact" className="bg-gray-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand */}
            <div>
              <h3 className="font-display text-3xl font-bold mb-6 text-pink-400">Nazrif.</h3>
              <p className="text-gray-400 mb-6">
                A destination for beauty, relaxation, and professional growth. Experience the pink glam revolution.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-pink-600 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition-colors"><Facebook size={20} /></a>
                <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-green-500 transition-colors"><MessageCircle size={20} /></a>
                <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition-colors"><Youtube size={20} /></a>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-serif text-xl font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start gap-3">
                  <MapPin className="text-pink-500 shrink-0 mt-1" size={18} />
                  <span>Shop No.7/8, Siddhivinayak Tower, Makwana Complex, V.S. Road, Virar (E) – 401305</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-pink-500 shrink-0" size={18} />
                  <div className="flex flex-col">
                    <a href="tel:7276903962" className="hover:text-white transition">7276903962</a>
                    <a href="tel:9076015476" className="hover:text-white transition">9076015476</a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-pink-500 shrink-0" size={18} />
                  <a href="mailto:info@nazrif.com" className="hover:text-white transition">info@nazrif.com</a>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h4 className="font-serif text-xl font-bold mb-6">Opening Hours</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex justify-between border-b border-gray-800 pb-2">
                  <span>Tuesday - Saturday</span>
                  <span>10:00 AM - 09:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-gray-800 pb-2">
                  <span>Monday</span>
                  <span>Closed</span>
                </li>
              </ul>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden h-48 bg-gray-800 relative">
               {/* Placeholder for Map */}
               <img 
                 src="https://picsum.photos/400/300?blur=2" 
                 alt="Map Location" 
                 className="w-full h-full object-cover opacity-50"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <Button variant="outline" className="bg-black/50 text-sm">View on Google Maps</Button>
               </div>
            </div>

          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; 2025 Nazrif Unisex Salon and Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;