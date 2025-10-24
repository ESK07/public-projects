import React from 'react';
import { Users, Target, Eye, Award, ArrowRight } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: 'BOSS LANCE',
      role: 'Chief Executive Officer',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Tech entrepreneur with 15+ years of industry experience.'
    },
    {
      name: 'SIR HAMILTON',
      role: 'Head of Technology',
      image: 'https://images.pexels.com/photos/3831645/pexels-photo-3831645.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Full-stack developer passionate about innovative solutions.'
    },
    {
      name: 'BLESSING SAYI',
      role: 'Lead Designer',
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Creative designer focused on user-centered design principles.'
    },
    {
      name: 'ARCHLOVE',
      role: 'Project Manager',
      image: 'https://images.pexels.com/photos/3831645/pexels-photo-3831645.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Agile expert ensuring projects deliver on time and budget.'
    }
  ];

  const values = [
    {
      icon: <Target className="h-12 w-12 text-green-500" />,
      title: 'Innovation',
      description: 'We push boundaries and embrace cutting-edge technologies to deliver groundbreaking solutions.'
    },
    {
      icon: <Users className="h-12 w-12 text-green-500" />,
      title: 'Collaboration',
      description: 'We work closely with our clients as partners to achieve shared success.'
    },
    {
      icon: <Award className="h-12 w-12 text-green-500" />,
      title: 'Excellence',
      description: 'We maintain the highest standards in everything we do, from code quality to client service.'
    },
    {
      icon: <Eye className="h-12 w-12 text-green-500" />,
      title: 'Transparency',
      description: 'We believe in clear communication and honest relationships with our clients.'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 via-emerald-500 to-green-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About Timeless Technology
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We are a Zimbabwe-based technology company dedicated to creating digital solutions that stand the test of time.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                Our Story
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2016, Timeless Technology emerged from a vision to bridge the digital divide 
                  in Zimbabwe and across Africa. We started as a small team of passionate developers and 
                  have grown into a full-service technology partner for businesses of all sizes.
                </p>
                <p>
                  Our journey began with simple website projects, but our commitment to excellence and 
                  continuous learning has enabled us to expand into mobile applications, cloud solutions, 
                  and AI integration. Today, we're proud to be at the forefront of Zimbabwe's digital transformation.
                </p>
                <p>
                  What sets us apart is our deep understanding of local market needs combined with 
                  international technology standards. We don't just build software; we create digital 
                  experiences that resonate with African users while meeting global quality benchmarks.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our team working"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent rounded-2xl"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white backdrop-blur-sm border border-green-200 rounded-2xl p-8 shadow-lg">
              <Target className="h-16 w-16 text-green-500 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower businesses across Africa with innovative technology solutions that drive growth, 
                efficiency, and digital transformation while maintaining the highest standards of quality and security.
              </p>
            </div>
            <div className="bg-white backdrop-blur-sm border border-green-200 rounded-2xl p-8 shadow-lg">
              <Eye className="h-16 w-16 text-emerald-500 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become the leading technology partner in Zimbabwe and beyond, recognized for our innovation, 
                reliability, and commitment to client success in the rapidly evolving digital landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and define who we are as a company.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-green-50 backdrop-blur-sm border border-green-200 rounded-xl p-8 text-center hover:bg-green-100 transition-all duration-300 group shadow-lg hover:shadow-xl"
              >
                <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The talented individuals who bring your technology vision to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white backdrop-blur-sm border border-green-200 rounded-xl overflow-hidden hover:bg-green-50 transition-all duration-300 group shadow-lg hover:shadow-xl"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-green-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-xl text-green-100 mb-8 leading-relaxed">
            Ready to take your business to the next level? We're here to make it happen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center bg-white text-green-600 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 space-x-2"
            >
              <span>Get In Touch</span>
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="/portfolio"
              className="border-2 border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 backdrop-blur-sm hover:bg-white/10"
            >
              View Our Work
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;