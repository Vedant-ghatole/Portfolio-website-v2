"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useState } from "react";
import { Copy, Check, Mail, Linkedin, Github, Twitter } from "lucide-react";

export function ContactSection() {
  const { greeting, note, email, social } = portfolioData.contact;
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative h-screen py-20 px-4 z-10 flex items-center justify-center">
      <div className="max-w-4xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-12 md:p-20 shadow-2xl relative overflow-hidden"
        >
          {/* Accent decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50" />
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-tighter">
            {greeting}
          </h2>
          
          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            {note}
          </p>

          <div className="flex flex-col items-center gap-6">
            <button 
              onClick={copyToClipboard}
              className="inline-flex items-center gap-4 bg-white text-black px-10 py-5 rounded-full font-bold text-xl hover:bg-green-400 hover:scale-105 transition-all duration-300 group relative"
            >
              <span className="flex items-center gap-2">
                {copied ? <Check size={20} /> : <Mail size={20} />}
                {copied ? "Email Copied!" : "Copy Email"}
              </span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
            
            <a 
              href={`mailto:${email}`}
              className="text-slate-500 hover:text-white transition-colors text-sm font-mono tracking-wider underline underline-offset-8"
            >
              {email}
            </a>
          </div>

          <div className="flex justify-center gap-8 mt-20">
            {social.map((link, i) => (
              <motion.a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="text-slate-500 hover:text-white transition-colors flex flex-col items-center gap-2 group"
              >
                <div className="text-2xl group-hover:scale-125 transition-transform duration-300">
                   {link.platform === "GitHub" && <Github />}
                   {link.platform === "LinkedIn" && <Linkedin />}
                   {link.platform === "Twitter" && <Twitter />}
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  {link.platform}
                </span>
              </motion.a>
            ))}
          </div>

          <p className="text-slate-600 text-xs font-mono mt-16 opacity-50">
            Built with Next.js, Three.js & Passion. © 2024 Vedant Ghatole
          </p>
        </motion.div>
      </div>
    </section>
  );
}
