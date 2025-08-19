import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Heart, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Users, 
  Shield, 
  Star,
  ChevronRight,
  Menu,
  X,
  Activity,
  Award,
  CheckCircle,
  Quote
} from 'lucide-react'
import './App.css'

// Import images
import logoImage from './assets/LivingWelllogo.jpeg'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Navigation */}
      <header className="fixed top-0 w-full z-50 bg-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <img src={logoImage} alt="LivingWell Health Care Center" className="h-12 w-12" />
              <div>
                <h1 className="text-xl font-bold text-slate-800">LivingWell</h1>
                <p className="text-sm text-slate-600">Health Care Center</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-slate-700 hover:text-blue-600 transition-colors">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-slate-700 hover:text-blue-600 transition-colors">About</button>
              <button onClick={() => scrollToSection('services')} className="text-slate-700 hover:text-blue-600 transition-colors">Services</button>
              <button onClick={() => scrollToSection('mission')} className="text-slate-700 hover:text-blue-600 transition-colors">Mission</button>
              <button onClick={() => scrollToSection('contact')} className="text-slate-700 hover:text-blue-600 transition-colors">Contact</button>
              <button onClick={() => scrollToSection('support')} className="text-slate-700 hover:text-blue-600 transition-colors">Support</button>
              <Button onClick={() => scrollToSection('contact')} className="bg-blue-600 hover:bg-blue-700">
                Schedule Consultation
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <nav className="py-4 space-y-2">
                <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50">Home</button>
                <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50">About</button>
                <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50">Services</button>
                <button onClick={() => scrollToSection('mission')} className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50">Mission</button>
                <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50">Contact</button>
                <button onClick={() => scrollToSection('support')} className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50">Support</button>
                <div className="px-4 py-2">
                  <Button onClick={() => scrollToSection('contact')} className="w-full bg-blue-600 hover:bg-blue-700">
                    Schedule Consultation
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                Faith-Based Healthcare
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-800 leading-tight">
                Healing with <span className="text-blue-600">Heart</span>, 
                Guided by <span className="text-green-600">Faith</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-4xl mx-auto">
                Holistic healthcare that treats the whole person - body, mind, and spirit. 
                Quality chiropractic care and physical therapy for everyone, regardless of ability to pay.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
              >
                Schedule Your Consultation
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => scrollToSection('about')}
                className="text-lg px-8 py-3 border-2"
              >
                Learn About Our Mission
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
              Where Healing Meets Hope
            </Badge>
            <h2 className="text-4xl font-bold text-slate-800">
              LivingWell Health Care Center
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              LivingWell Health Care Center is a faith-based, non-profit holistic healthcare facility 
              dedicated to providing comprehensive chiropractic care and physical therapy services. 
              Founded on Christian principles, we believe that true healing encompasses the whole person - 
              body, mind, and spirit.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Our mission is simple yet profound: to provide exceptional healthcare to all members 
              of our community, regardless of their financial circumstances. Supported by generous 
              Christian organizations and guided by biblical values of compassion and service, 
              we strive to be a beacon of hope and healing in our community.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose LivingWell Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 mb-4">
              Why Choose LivingWell
            </Badge>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              What Makes Us Different
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We're more than just a healthcare provider - we're a community committed to healing and hope.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">No One Turned Away</h3>
              <p className="text-slate-600">Care provided regardless of ability to pay</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Experienced Practitioners</h3>
              <p className="text-slate-600">Licensed professionals with years of experience</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Holistic Approach</h3>
              <p className="text-slate-600">Treating the whole person, not just symptoms</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Faith-Based Care</h3>
              <p className="text-slate-600">Optional spiritual support and prayer</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Community Focused</h3>
              <p className="text-slate-600">Deeply rooted in local community values</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Sliding Scale Fees</h3>
              <p className="text-slate-600">Affordable options based on individual circumstances</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 mb-4">
              Our Services
            </Badge>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Comprehensive Care for Your Whole Well-Being
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We offer a range of holistic healthcare services designed to treat the whole person, 
              combining professional medical care with spiritual support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Chiropractic Care */}
            <div className="bg-slate-50 p-8 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Chiropractic Care</h3>
              <ul className="text-left space-y-2 text-slate-600">
                <li>• Spinal adjustments and alignment</li>
                <li>• Pain management and relief</li>
                <li>• Posture correction and education</li>
                <li>• Preventive wellness care</li>
                <li>• Treatment for sports injuries</li>
                <li>• Headache and migraine relief</li>
              </ul>
            </div>

            {/* Physical Therapy */}
            <div className="bg-slate-50 p-8 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Physical Therapy</h3>
              <ul className="text-left space-y-2 text-slate-600">
                <li>• Injury rehabilitation</li>
                <li>• Post-surgical recovery</li>
                <li>• Strength and mobility training</li>
                <li>• Balance and coordination therapy</li>
                <li>• Chronic pain management</li>
                <li>• Movement education and prevention</li>
              </ul>
            </div>

            {/* Holistic Approach */}
            <div className="bg-slate-50 p-8 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Holistic Approach</h3>
              <ul className="text-left space-y-2 text-slate-600">
                <li>• Personalized treatment plans</li>
                <li>• Mind-body wellness integration</li>
                <li>• Nutritional guidance</li>
                <li>• Stress management techniques</li>
                <li>• Prayer and spiritual support</li>
                <li>• Community wellness education</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section with Core Values */}
      <section id="mission" className="py-20 bg-gradient-to-br from-blue-600 to-green-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-white/20 text-white hover:bg-white/20 mb-4">
              Our Mission
            </Badge>
            <h2 className="text-4xl font-bold mb-6">
              Called to Serve, Committed to Heal
            </h2>
            <p className="text-xl opacity-90 max-w-4xl mx-auto leading-relaxed">
              "Whatever you did for one of the least of these brothers and sisters of mine, you did for me." 
              - Matthew 25:40. This calling drives our commitment to providing quality healthcare to all, 
              regardless of economic status.
            </p>
          </div>

          {/* Core Values */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center mb-12">Our Core Values</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <Star className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-semibold">Faith</h4>
                <p className="opacity-90">We integrate Christian principles into our approach to healing</p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <Heart className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-semibold">Compassion</h4>
                <p className="opacity-90">Every patient is treated with dignity, respect, and love</p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <Award className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-semibold">Excellence</h4>
                <p className="opacity-90">We provide the highest quality of care using proven methods</p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-semibold">Accessibility</h4>
                <p className="opacity-90">Healthcare should be available to all, not just those who can afford it</p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <Users className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-semibold">Community</h4>
                <p className="opacity-90">We strengthen our community through health and wellness</p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-semibold">Stewardship</h4>
                <p className="opacity-90">We responsibly manage the resources entrusted to us</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-4">
              Patient Stories
            </Badge>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Stories of Hope and Healing
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Hear from our patients about their journey to wellness and the difference 
              faith-based healthcare has made in their lives.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-slate-50 p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <Quote className="h-8 w-8 text-blue-600 mr-3" />
                <div className="flex text-yellow-400">
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                </div>
              </div>
              <p className="text-slate-600 mb-6 italic">
                "The staff at LivingWell didn't just treat my back pain - they treated me as a whole person. 
                The combination of excellent medical care and genuine Christian compassion made all the 
                difference in my recovery."
              </p>
              <div className="border-t pt-4">
                <p className="font-semibold text-slate-800">Sarah M.</p>
                <p className="text-sm text-slate-500">Chiropractic Patient</p>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-slate-50 p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <Quote className="h-8 w-8 text-green-600 mr-3" />
                <div className="flex text-yellow-400">
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                </div>
              </div>
              <p className="text-slate-600 mb-6 italic">
                "When I lost my job and couldn't afford healthcare, LivingWell was there for me. 
                They never made me feel like charity - just like family. I'm forever grateful."
              </p>
              <div className="border-t pt-4">
                <p className="font-semibold text-slate-800">Michael R.</p>
                <p className="text-sm text-slate-500">Physical Therapy Patient</p>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-slate-50 p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <Quote className="h-8 w-8 text-purple-600 mr-3" />
                <div className="flex text-yellow-400">
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                </div>
              </div>
              <p className="text-slate-600 mb-6 italic">
                "The holistic approach at LivingWell helped me understand that healing involves more than 
                just physical treatment. The spiritual support was exactly what I needed during a difficult time."
              </p>
              <div className="border-t pt-4">
                <p className="font-semibold text-slate-800">Jennifer L.</p>
                <p className="text-sm text-slate-500">Holistic Care Patient</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-4">
              Get In Touch
            </Badge>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Begin Your Journey to Wellness
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Ready to experience compassionate, faith-based healthcare? Contact us today.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-2xl text-center">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Ready to Get Started?</h3>
              <p className="text-slate-600 mb-6">
                Contact us today to schedule your consultation. We're here to help you on your journey to wellness.
              </p>
              <div className="space-y-4">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (555) 123-WELL
                </Button>
                <Button variant="outline" className="w-full border-2 text-lg py-3">
                  <Mail className="mr-2 h-5 w-5" />
                  Send Email
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section id="support" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">
              Support Our Mission
            </Badge>
            <h2 className="text-4xl font-bold text-slate-800">
              Help Us Serve More People
            </h2>
            <p className="text-xl text-slate-600">
              LivingWell operates through the generous support of Christian organizations and 
              community members who share our vision of accessible healthcare for all.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 pt-8">
              <div className="flex items-center space-x-3">
                <Heart className="h-6 w-6 text-red-500" />
                <span className="text-slate-700">Financial donations to support operations</span>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="h-6 w-6 text-blue-500" />
                <span className="text-slate-700">Volunteer opportunities for community service</span>
              </div>
              <div className="flex items-center space-x-3">
                <Heart className="h-6 w-6 text-green-500" />
                <span className="text-slate-700">Prayer support for our patients and staff</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-6 w-6 text-purple-500" />
                <span className="text-slate-700">Corporate sponsorship and partnerships</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                Learn About Supporting Us
              </Button>
              <Button size="lg" variant="outline" className="border-2">
                Volunteer Opportunities
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Logo and Description */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <img src={logoImage} alt="LivingWell" className="h-10 w-10" />
                <div>
                  <div className="text-lg font-bold">LivingWell</div>
                  <div className="text-sm text-slate-400">Health Care Center</div>
                </div>
              </div>
              <p className="text-slate-400">
                Faith-based holistic healthcare serving our community with compassion and excellence.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">Services</button></li>
                <li><button onClick={() => scrollToSection('mission')} className="hover:text-white transition-colors">Our Mission</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">Contact</button></li>
                <li><button onClick={() => scrollToSection('support')} className="hover:text-white transition-colors">Support Us</button></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Chiropractic Care</li>
                <li>Physical Therapy</li>
                <li>Holistic Wellness</li>
                <li>Community Outreach</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-slate-400">
                <div>123 Wellness Way</div>
                <div>Healing City, HC 12345</div>
                <div>(555) 123-WELL</div>
                <div>info@livingwellhealthcare.org</div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 LivingWell Health Care Center. All rights reserved. | Non-Profit Organization | Supported by Christian Organizations</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

