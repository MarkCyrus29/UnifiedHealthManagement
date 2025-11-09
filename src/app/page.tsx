"use client";
import { useState, useEffect } from "react";
import {
  Heart,
  Users,
  Award,
  Target,
  TrendingUp,
  Shield,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { motion } from "motion/react";
import Image from "next/image";

export default function Home() {
  const [activeValue, setActiveValue] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveValue((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Patient-Centered Care",
      description:
        "We prioritize the individual needs and well-being of every patient, ensuring personalized attention and comprehensive care that puts you first.",
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaborative Approach",
      description:
        "Our integrated network of healthcare professionals works together seamlessly to provide coordinated, efficient care across all specialties.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excellence in Service",
      description:
        "We maintain the highest standards of medical excellence through continuous improvement, innovation, and evidence-based practices.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Community Focus",
      description:
        "We are committed to serving our communities with accessible, affordable, and quality healthcare solutions that make a difference.",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const stats = [
    {
      value: "50K+",
      label: "Patients Served",
      icon: <Users className="w-6 h-6" />,
    },
    {
      value: "200+",
      label: "Healthcare Professionals",
      icon: <Award className="w-6 h-6" />,
    },
    {
      value: "98%",
      label: "Patient Satisfaction",
      icon: <Heart className="w-6 h-6" />,
    },
    {
      value: "15+",
      label: "Years of Excellence",
      icon: <TrendingUp className="w-6 h-6" />,
    },
  ];

  const principles = [
    "Evidence-based medical practices",
    "Continuous quality improvement",
    "Transparent communication",
    "Ethical decision making",
    "Innovation and technology adoption",
    "Compassionate patient care",
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-teal-50 via-white to-emerald-50">
      {/* Hero Section */}
      <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1666886573230-2b730505f298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwaGVhbHRoY2FyZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjE5MTgyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Healthcare professionals"
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-linear-to-br from-teal-900/95 via-emerald-900/90 to-cyan-800/95" />

          {/* Animated Gradient Orbs */}
          <div className="absolute top-20 left-20 w-72 h-72 bg-teal-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-500/30 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        <div className="relative z-10 text-center text-white max-w-5xl px-6 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block mb-6"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span className="text-sm">Transforming Healthcare Together</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white! mb-6 text-5xl md:text-7xl"
          >
            Unified Health Management
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-teal-100 mb-12 leading-relaxed"
          >
            Building a healthier tomorrow through unified, compassionate care
            that puts patients at the heart of everything we do
          </motion.p>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all hover:scale-105"
              >
                <div className="flex justify-center mb-3 text-teal-300">
                  {stat.icon}
                </div>
                <div className="text-3xl mb-2">{stat.value}</div>
                <p className="text-sm text-teal-200">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <div className="inline-block px-6 py-2 rounded-full bg-linear-to-r from-teal-100 to-emerald-100 text-teal-700 mb-4">
              Our Mission
            </div>
            <h2 className="mb-6 text-foreground!">Dedicated to Excellence</h2>
          </div>

          <Card className="relative overflow-hidden border-0 shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-br from-teal-500/20 to-emerald-500/20 rounded-full blur-3xl" />
            <div className="relative p-12">
              <p className="text-center text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto">
                At Unified Health Management, we are dedicated to{" "}
                <span className="text-teal-600">
                  transforming healthcare delivery
                </span>{" "}
                through integration, innovation, and unwavering commitment to
                patient well-being. We believe that exceptional healthcare is
                built on a foundation of{" "}
                <span className="text-emerald-600">
                  collaboration, trust, and continuous improvement
                </span>
                . Our mission is to provide accessible, high-quality medical
                services that empower individuals and strengthen communities.
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Core Values - Interactive Cards */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <div className="inline-block px-6 py-2 rounded-full bg-linear-to-r from-emerald-100 to-teal-100 text-emerald-700 mb-4">
              Core Values
            </div>
            <h2 className="mb-4">What Drives Us Forward</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our values shape every decision we make and every interaction we
              have
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer h-full ${
                    activeValue === index ? "scale-105" : ""
                  }`}
                  onClick={() => setActiveValue(index)}
                >
                  <div
                    className={`absolute inset-0 bg-linear-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />
                  <div className="relative p-8">
                    <div
                      className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-linear-to-br ${value.color} text-white mb-6 group-hover:scale-110 transition-transform duration-500`}
                    >
                      {value.icon}
                    </div>
                    <h3 className="mb-4">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r ${
                      value.color
                    } transform origin-left transition-transform duration-500 ${
                      activeValue === index ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Vision Section with Image */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block px-6 py-2 rounded-full bg-linear-to-r from-green-100 to-teal-100 text-green-700 mb-6">
                Our Vision
              </div>
              <h2 className="mb-6">Shaping the Future of Healthcare</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  We envision a healthcare system where every individual has
                  access to{" "}
                  <span className="text-teal-600">
                    comprehensive, coordinated medical services
                  </span>{" "}
                  that address their unique needs. Through our unified approach,
                  we strive to eliminate barriers and create seamless care
                  experiences.
                </p>
                <p>
                  Our commitment extends beyond treatment to{" "}
                  <span className="text-emerald-600">
                    prevention, education, and long-term wellness
                  </span>
                  . We invest in cutting-edge technology, evidence-based
                  practices, and ongoing professional development to ensure our
                  patients receive the best possible care.
                </p>
              </div>

              {/* Principles List */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                {principles.map((principle, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{principle}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 md:order-2 relative">
              <div className="absolute -top-6 -right-6 w-72 h-72 bg-linear-to-br from-teal-300/30 to-emerald-300/30 rounded-full blur-3xl" />

              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500 w-full h-[500px]">
                <Image
                  src="https://images.unsplash.com/photo-1758574437870-f83c160efd82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjB0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NjE5MTI4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Healthcare team"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-teal-900/50 to-transparent" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Commitment Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="relative overflow-hidden border-0 bg-linear-to-br from-teal-600 to-emerald-600 text-white shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="relative p-12 text-center">
              <Shield className="w-16 h-16 mx-auto mb-6 text-teal-200" />
              <h2 className="text-white! mb-6">Our Commitment to You</h2>
              <p className="text-teal-100 text-lg leading-relaxed max-w-3xl mx-auto">
                By fostering strong partnerships with healthcare providers,
                community organizations, and patients themselves, we create a
                collaborative ecosystem that promotes health and healing at
                every level. Your trust is our responsibility, and your health
                is our priority.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
