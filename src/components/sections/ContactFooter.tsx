"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function ContactFooter() {
  const { email, phone, location, social } = portfolioData.contact;
  const github = social.find(s => s.platform === "GitHub")?.url;
  const linkedin = social.find(s => s.platform === "LinkedIn")?.url;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Simple alert-based toast would go here, or a custom one
  };

  return (
    <footer id="contact" className="min-h-screen py-24 px-8 md:px-24 flex flex-col justify-center items-center text-center bg-gradient-to-b from-[#0a0a1a] to-[#050510]">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Connect deeply.</h2>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto">
            Let's grow together and build something truly meaningful.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div 
            onClick={() => copyToClipboard(email)}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-nature-500/30 transition-all cursor-pointer group"
          >
            <Mail className="mx-auto mb-4 text-slate-500 group-hover:text-nature-400 transition-colors" size={28} />
            <span className="block text-sm text-slate-500 uppercase tracking-widest mb-1">Email</span>
            <span className="text-lg font-bold truncate block">{email}</span>
          </div>
          
          <div 
            onClick={() => copyToClipboard(phone)}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-nature-500/30 transition-all cursor-pointer group"
          >
            <Phone className="mx-auto mb-4 text-slate-500 group-hover:text-nature-400 transition-colors" size={28} />
            <span className="block text-sm text-slate-500 uppercase tracking-widest mb-1">Phone</span>
            <span className="text-lg font-bold">{phone}</span>
          </div>

          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 cursor-default">
            <MapPin className="mx-auto mb-4 text-slate-500" size={28} />
            <span className="block text-sm text-slate-500 uppercase tracking-widest mb-1">Location</span>
            <span className="text-lg font-bold">{location}</span>
          </div>
        </div>

        <div className="flex justify-center gap-8 mb-20">
          <motion.a
            whileHover={{ scale: 1.1, y: -5 }}
            href={github}
            target="_blank"
            className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-nature-500/50 hover:bg-nature-500/10 transition-all"
          >
            <Github size={28} />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1, y: -5 }}
            href={linkedin}
            target="_blank"
            className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-nature-400/50 hover:bg-nature-400/10 transition-all"
          >
            <Linkedin size={28} />
          </motion.a>
        </div>

        <div className="pt-20 border-t border-white/5 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-slate-600 italic mb-4"
          >
            "The story never truly ends."
          </motion.div>
          <p className="text-slate-700 text-sm tracking-wide">
            © 2025 Vedant Ghatole. Crafted with passion.
          </p>
        </div>
      </div>
    </footer>
  );
}
