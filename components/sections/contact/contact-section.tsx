"use client";

import { motion } from "framer-motion";
import { Send, Mail, Phone, Copy } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  // Social links removed per user request

  return (
    <section
      className="min-h-screen bg-gradient-to-br from-background via-background to-muted/10 flex items-center justify-center p-6 relative overflow-hidden"
      id="contact"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-blue-500/3 to-transparent rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block px-4 py-2 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6"
          >
            004. Get In Touch
          </motion.span>

          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent">
            Let's Plan Your Next Adventure
            <br />
            <span className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 bg-clip-text text-transparent">With FastGuzo</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Ready to explore the world? Contact us to start planning your dream trip, get a custom itinerary, or ask about our travel services.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-8 px-4 md:px-0">
            {/* Contact Methods */}
            <div className="space-y-6 pr-0 md:pr-4">
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

              {/* Phone card: stacked numbers */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="group relative p-6 rounded-2xl bg-card/50 backdrop-blur-lg border border-border/40 hover:border-blue-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <div className="space-y-6">
                  {/* Primary Phone Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                        <Phone className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <a href="tel:+251928929394" className="text-lg font-medium hover:text-blue-600 transition-colors">+251 92 892 9394</a>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => copyToClipboard("+251928929394", "phone")}
                      className="w-8 h-8 rounded-lg bg-muted/50 hover:bg-blue-500/10 flex items-center justify-center transition-colors"
                    >
                      {copied === "phone" ? <span className="text-xs text-blue-600">✓</span> : <Copy className="w-4 h-4 text-muted-foreground" />}
                    </motion.button>
                  </div>

                  {/* Mobile Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                        <Phone className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Mobile</p>
                        <a href="tel:+251952434344" className="text-lg font-medium hover:text-blue-600 transition-colors">+251 95 243 4344</a>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => copyToClipboard("+251952434344", "phone2")}
                      className="w-8 h-8 rounded-lg bg-muted/50 hover:bg-blue-500/10 flex items-center justify-center transition-colors"
                    >
                      {copied === "phone2" ? <span className="text-xs text-blue-600">✓</span> : <Copy className="w-4 h-4 text-muted-foreground" />}
                    </motion.button>
                  </div>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="group relative p-6 rounded-2xl bg-card/50 backdrop-blur-lg border border-border/40 hover:border-blue-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                      <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a href="mailto:Fastguzoglobalservice@gmail.com" className="text-lg font-medium hover:text-blue-600 transition-colors">Fastguzoglobalservice@gmail.com</a>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => copyToClipboard("Fastguzoglobalservice@gmail.com", "email")}
                    className="w-8 h-8 rounded-lg bg-muted/50 hover:bg-blue-500/10 flex items-center justify-center transition-colors"
                  >
                    {copied === "email" ? <span className="text-xs text-blue-600">✓</span> : <Copy className="w-4 h-4 text-muted-foreground" />}
                  </motion.button>
                </div>
              </motion.div>
            </div>

            <div className="space-y-6 pl-0 md:pl-4">
              {/* Social links removed */}

              {/* Call to Action */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-purple-500/10 border border-blue-500/20"
              >
                <h4 className="font-semibold mb-2">Ready to start a project?</h4>
                <p className="text-sm text-muted-foreground mb-4">I'm always excited to work on new and challenging projects.</p>
                <motion.a
                  href="mailto:Fastguzoglobalservice@gmail.com?subject=Travel%20Inquiry"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </motion.a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
