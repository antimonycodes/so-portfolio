import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Star,
  Award,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  MessageSquare,
  Headphones,
  BarChart3,
  Zap,
} from "lucide-react";
import img from "./assets/G4wJ9rlWYAAOJVV.jpeg";
import pone from "./assets/pone.jpg";
import ptwo from "./assets/ptwo.jpg";

const CustomerCarePortfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(sectionId);
    setIsMenuOpen(false);
  };

  const services = [
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Customer Support Excellence",
      description:
        "Providing empathetic, solution-focused support across multiple channels including phone, email, chat, and social media to ensure customer satisfaction.",
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "Complaint Resolution",
      description:
        "Expert at de-escalating tense situations and transforming dissatisfied customers into brand advocates through active listening and creative problem-solving.",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Customer Success Management",
      description:
        "Proactive engagement strategies to maximize customer lifetime value, reduce churn, and identify upselling opportunities through relationship building.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Collaboration & Training",
      description:
        "Mentoring junior team members, creating support documentation, and implementing best practices to elevate overall team performance.",
    },
  ];

  const skills = [
    { name: "Customer Relationship Management", level: 95 },
    { name: "Problem Solving & Critical Thinking", level: 92 },
    { name: "Empathetic Communication", level: 98 },
    { name: "Conflict Resolution", level: 90 },
    { name: "Time Management & Multitasking", level: 88 },
    { name: "Active Listening", level: 96 },
  ];

  const tools = [
    "Zendesk",
    "Salesforce",
    "Intercom",
    "Freshdesk",
    "HubSpot",
    "Slack",
    "Microsoft Teams",
    "Google Workspace",
    "Asana",
    "LiveChat",
    "Help Scout",
    "Aircall",
    "Jira Service Desk",
  ];

  const works = [
    {
      title: "Reduced Response Time by 45%",
      company: "TechFlow Solutions",
      description:
        "Implemented a ticket categorization system and created response templates that reduced average response time from 4 hours to 2.2 hours while maintaining quality.",
      impact: "1,200+ tickets resolved monthly",
      metric: "95% CSAT Score",
    },
    {
      title: "Customer Retention Initiative",
      company: "CloudServe Inc.",
      description:
        "Developed a proactive outreach program identifying at-risk customers, resulting in significant churn reduction and increased customer loyalty.",
      impact: "22% reduction in churn rate",
      metric: "87 NPS Score",
    },
    {
      title: "Knowledge Base Optimization",
      company: "Digital Commerce Co.",
      description:
        "Created comprehensive self-service resources that empowered customers to resolve common issues independently, reducing ticket volume.",
      impact: "30% decrease in basic inquiries",
      metric: "2,000+ monthly article views",
    },
  ];

  const testimonials = [
    {
      name: "",
      role: "Customer Service Representative",
      company: "Vegeel Compliance",
      text: "Working with Serikudi at Vegeel Compliance has been a game-changer for our operations. Her expertise in managing sensitive compliance data with absolute discretion and accuracy has been crucial to our success. She handles our calendar management seamlessly, ensuring our team never misses important deadlines or meetings. Her proactive approach to problem-solving and her ability to anticipate needs before they arise truly sets her apart. She's not just an employee; she's a strategic partner in our business growth.",
    },
    {
      name: "",
      role: "Operations Manager",
      company: "Fastrak Connect Management Team",
      text: "Serikudi has been an invaluable asset to our team at Fastrak Connect. Her ability to manage high-volume customer inquiries while maintaining exceptional quality and professionalism is remarkable. She consistently exceeded our response time targets and received outstanding feedback from our clients. Her data entry accuracy and attention to detail saved us countless hours of corrections. We couldn't have asked for a more dedicated and competent team member.",
    },
    // {
    //   name: "Emily Rodriguez",
    //   role: "Team Lead",
    //   company: "Digital Commerce Co.",
    //   text: "Goes above and beyond every single day. Not only excels in customer interactions but also mentors team members and contributes innovative ideas to improve our processes.",
    // },
  ];

  const whyHireMe = [
    {
      icon: <Star className="w-6 h-6" />,
      title: "Proven Track Record",
      description:
        "Consistently achieved 95%+ customer satisfaction scores and exceeded performance targets across multiple organizations.",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Confidential & Discreet",
      description:
        "Having worked with compliance and telecommunications sectors, I understand the critical importance of data security and confidentiality. Your business information and customer data are handled with the highest level of professionalism and discretion.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Quick Learner",
      description:
        "Rapidly master new tools, systems, and products. Adaptable to changing environments and eager to embrace new challenges.",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Adaptable & Technology-Savvy",
      description:
        "Proficient across multiple platforms and quick to learn new systems, I seamlessly integrate into your existing workflows while bringing innovative solutions to optimize processes and enhance efficiency.",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Customer-First Mindset",
      description:
        "Genuine passion for helping people. Every interaction is an opportunity to create a positive experience and build lasting relationships.",
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/95 backdrop-blur-sm border-b border-gray-800"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="text-2xl font-bold">
              <span className="text-white">Serikudi</span>
              <span className="text-orange-500"> Olayinka A</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {[
                "Home",
                "About",
                "Services",
                "Skills",
                "Works",
                "Testimonials",
                "Contact",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-lime-400 ${
                    activeSection === item.toLowerCase()
                      ? "text-lime-400"
                      : "text-gray-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* download cv */}
            <div className=" ">Download CV</div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black border-t border-gray-800">
            <div className="px-6 py-4 space-y-4">
              {[
                "Home",
                "About",
                "Services",
                "Skills",
                "Works",
                "Testimonials",
                "Contact",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left text-gray-300 hover:text-lime-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-32 pb-20 px-6 lg:px-8 min-h-screen flex items-center"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-lime-400/10 border border-lime-400/30 rounded-full text-lime-400 text-sm mb-6">
                Available for New Opportunities
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                Customer Care
                <span className="block text-lime-400">Specialist</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Transforming customer interactions into lasting relationships.
                Expert in delivering exceptional support experiences that drive
                satisfaction, loyalty, and business growth.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-8 py-4 bg-lime-400 text-black font-semibold rounded-lg hover:bg-lime-300 transition-all hover:scale-105"
                >
                  Let's Connect
                </button>
                <button
                  onClick={() => scrollToSection("works")}
                  className="px-8 py-4 border-2 border-orange-500 text-orange-500 font-semibold rounded-lg hover:bg-orange-500 hover:text-black transition-all"
                >
                  View My Work
                </button>
              </div>
            </div>
            <div className="relative w-full h-80 md:h-96 lg:h-[600px] rounded-xl overflow-hidden border-4 border-lime-400/30">
              <img src={pone} alt="" className=" w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              About <span className="text-orange-500">Me</span>
            </h2>
            <div className="w-20 h-1 bg-lime-400"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                I'm a passionate customer care professional with over 5 years of
                experience helping businesses build meaningful relationships
                with their customers. My approach combines empathy, efficiency,
                and strategic thinking to deliver support experiences that
                exceed expectations.
              </p>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Throughout my career, I've managed thousands of customer
                interactions across various industries, consistently maintaining
                high satisfaction scores while identifying opportunities to
                improve processes and reduce friction.
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                I believe every customer interaction is an opportunity to make a
                positive impact. Whether resolving complex issues or providing
                proactive guidance, I'm committed to turning every touchpoint
                into a moment that strengthens brand loyalty.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="border border-lime-400/30 p-6 rounded-lg bg-lime-400/5">
                  <div className="text-3xl font-bold text-lime-400 mb-2">
                    10K+
                  </div>
                  <div className="text-gray-400">Tickets Resolved</div>
                </div>
                <div className="border border-orange-500/30 p-6 rounded-lg bg-orange-500/5">
                  <div className="text-3xl font-bold text-orange-500 mb-2">
                    98%
                  </div>
                  <div className="text-gray-400">First Call Resolution</div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="border-l-4 border-lime-400 pl-6">
                <h3 className="text-xl font-semibold mb-2 text-lime-400">
                  My Philosophy
                </h3>
                <p className="text-gray-400">
                  Customer care isn't just about solving problems—it's about
                  understanding people, anticipating needs, and creating
                  experiences that turn customers into advocates.
                </p>
              </div>
              <div className="border-l-4 border-orange-500 pl-6">
                <h3 className="text-xl font-semibold mb-2 text-orange-500">
                  What Drives Me
                </h3>
                <p className="text-gray-400">
                  The satisfaction of transforming a frustrated customer into a
                  happy one. Every resolved issue and every positive feedback
                  fuels my passion for excellence in customer service.
                </p>
              </div>
              <div className="border-l-4 border-lime-400 pl-6">
                <h3 className="text-xl font-semibold mb-2 text-lime-400">
                  Continuous Growth
                </h3>
                <p className="text-gray-400">
                  I stay updated with the latest customer service trends, tools,
                  and methodologies to ensure I'm always delivering cutting-edge
                  support experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Services I <span className="text-lime-400">Offer</span>
            </h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Comprehensive customer care solutions designed to elevate your
              customer experience and drive business success
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="border border-gray-800 p-8 rounded-xl hover:border-lime-400/50 transition-all group bg-zinc-950"
              >
                <div className="text-lime-400 mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-4 group-hover:text-lime-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Tools Section */}
      <section id="skills" className="py-20 px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Skills & <span className="text-orange-500">Expertise</span>
            </h2>
            <div className="w-20 h-1 bg-lime-400"></div>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-lime-400">
                Core Competencies
              </h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-lime-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-lime-400 to-orange-500 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-orange-500">
                Tools & Platforms
              </h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <div
                    key={index}
                    className="px-5 py-3 border border-gray-800 rounded-lg text-gray-300 hover:border-lime-400 hover:text-lime-400 transition-all cursor-default bg-black"
                  >
                    {tool}
                  </div>
                ))}
              </div>
              <div className="mt-12 p-6 border border-orange-500/30 rounded-xl bg-orange-500/5">
                <h4 className="text-xl font-semibold mb-4 text-orange-500">
                  Additional Expertise
                </h4>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      Multilingual support capabilities (English, Spanish)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      Data analysis and reporting for insights-driven decisions
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                    <span>Process improvement and workflow optimization</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                    <span>Crisis management and escalation handling</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Works Section */}
      <section id="works" className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              My <span className="text-lime-400">Impact</span>
            </h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Real results from real-world challenges. Here's how I've made a
              difference.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {works.map((work, index) => (
              <div
                key={index}
                className="border border-gray-800 rounded-xl p-8 hover:border-lime-400/50 transition-all bg-zinc-950 group"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-orange-500" />
                  <span className="text-sm text-gray-500">{work.company}</span>
                </div>
                <h3 className="text-2xl font-semibold mb-4 group-hover:text-lime-400 transition-colors">
                  {work.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {work.description}
                </p>
                <div className="space-y-3 pt-4 border-t border-gray-800">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Impact</span>
                    <span className="text-lime-400 font-semibold">
                      {work.impact}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Metric</span>
                    <span className="text-orange-500 font-semibold">
                      {work.metric}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Hire Me Section */}
      <section className="py-20 px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Why <span className="text-orange-500">Hire Me</span>
            </h2>
            <div className="w-20 h-1 bg-lime-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              I bring more than just experience—I bring passion, dedication, and
              proven results to every customer interaction
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyHireMe.map((reason, index) => (
              <div
                key={index}
                className="p-6 border border-gray-800 rounded-xl hover:border-orange-500/50 transition-all group bg-black"
              >
                <div className="text-orange-500 mb-4 group-hover:scale-110 transition-transform">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-orange-500 transition-colors">
                  {reason.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              What People <span className="text-lime-400">Say</span>
            </h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Feedback from colleagues and managers who've witnessed my
              commitment to excellence
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="border border-gray-800 rounded-xl p-8 hover:border-lime-400/50 transition-all bg-zinc-950"
              >
                {/* <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-orange-500 text-orange-500"
                    />
                  ))}
                </div> */}
                <p className="text-gray-300 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="pt-4 border-t border-gray-800">
                  <div className="font-semibold text-lime-400">
                    {testimonial.name}
                  </div>
                  {/* <div className="text-sm text-gray-500">
                    {testimonial.role}
                  </div> */}
                  <div className="text-sm text-gray-600">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Let's <span className="text-orange-500">Work Together</span>
            </h2>
            <div className="w-20 h-1 bg-lime-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-400">
              Ready to elevate your customer service operations and reclaim your
              valuable time? Let's discuss how I can contribute to your business
              success as your dedicated Customer Service Representative and
              Virtual Assistant. I offer a complimentary discovery consultation
              to understand your unique needs and demonstrate how my expertise
              aligns with your business objectives.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 border border-gray-800 rounded-xl hover:border-lime-400/50 transition-all bg-black">
                <Mail className="w-6 h-6 text-lime-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Email</div>
                  <a
                    href="mailto:alex.care@email.com"
                    className="text-gray-400 hover:text-lime-400 transition-colors"
                  >
                    Olayinka.serikudi@outlook.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6 border border-gray-800 rounded-xl hover:border-lime-400/50 transition-all bg-black">
                <Phone className="w-6 h-6 text-orange-500 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Phone</div>
                  <a
                    href="tel:+2348122739450"
                    className="text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    + (234) 812-273-9450
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4 p-6 border border-gray-800 rounded-xl hover:border-lime-400/50 transition-all bg-black">
                <MapPin className="w-6 h-6 text-lime-400 shrink-0 mt-1" />
                <div>
                  <div className="font-semibold mb-1">Location</div>
                  <div className="text-gray-400">Nigeria</div>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <a
                  href="https://www.linkedin.com/in/olayinka-a-serikudi-2445a0198"
                  className="w-12 h-12 border border-gray-800 rounded-lg flex items-center justify-center hover:border-lime-400 hover:text-lime-400 transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg focus:border-lime-400 focus:outline-none transition-colors text-white"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg focus:border-lime-400 focus:outline-none transition-colors text-white"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  className="w-full px-4 py-3 bg-black border border-gray-800 rounded-lg focus:border-lime-400 focus:outline-none transition-colors text-white resize-none"
                />
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  alert(
                    "Thank you for your message! I will get back to you soon."
                  );
                }}
                className="w-full px-8 py-4 bg-lime-400 text-black font-semibold rounded-lg hover:bg-lime-300 transition-all hover:scale-105"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p>
            © 2025 Serikudi Olayinka Dedicated to exceptional customer
            experiences.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default CustomerCarePortfolio;
