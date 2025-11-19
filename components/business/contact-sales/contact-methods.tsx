"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";

const contactMethods = [
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak directly with our sales team",
    detail: "+44 20 7123 4567",
    action: "tel:+442071234567",
    hours: "Mon-Fri, 9am-6pm GMT",
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "Get a response within 24 hours",
    detail: "sales@globalpay.com",
    action: "mailto:sales@globalpay.com",
    hours: "We respond within 24 hours",
  },
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Chat with us in real-time",
    detail: "Available now",
    action: "#",
    hours: "Mon-Fri, 9am-6pm GMT",
  },
];

export default function ContactMethods() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Other Ways to Reach Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Choose the contact method that works best for you
          </motion.p>
        </div>

        {/* Contact methods grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={index}
                href={method.action}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-[#2d5f3f]/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-[#2d5f3f] transition-colors">
                  {method.title}
                </h3>
                <p className="text-gray-600 mb-4">{method.description}</p>
                <p className="text-[#2d5f3f] font-semibold mb-2">{method.detail}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span>{method.hours}</span>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Office location */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-4xl mx-auto bg-white rounded-2xl p-8 border border-gray-200 shadow-lg"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Visit Our Office</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Meet with our team in person at our London headquarters
              </p>
              <address className="not-italic text-gray-700 leading-relaxed">
                GlobalPay Business<br />
                25 Old Broad Street<br />
                London EC2N 1HQ<br />
                United Kingdom
              </address>
              <div className="mt-6 flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Office Hours: Monday - Friday, 9:00 AM - 6:00 PM GMT</span>
              </div>
            </div>

            <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Map View</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
