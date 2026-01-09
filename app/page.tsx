"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, Globe, Cpu, Github, Linkedin } from 'lucide-react';

export default function Portfolio() {
  const [terminalText, setTerminalText] = useState("Type 'help' to see commands...");
  const [inputValue, setInputValue] = useState("");

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputValue.toLowerCase();
    if (cmd === 'help') setTerminalText("Available: about, skills, contact, airtel-audit");
    else if (cmd === 'about') setTerminalText("Network Specialist & Security Researcher based in Uganda.");
    else if (cmd === 'skills') setTerminalText("V2Ray, DPI Bypass, Penetration Testing, Python, Next.js.");
    else if (cmd === 'airtel-audit') setTerminalText("Status: VPN Penetration Test Successful. Obfuscation protocols deployed.");
    else setTerminalText(`Command not found: ${cmd}`);
    setInputValue("");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-mono p-4 md:p-10">
      <nav className="flex justify-between items-center mb-16">
        <div className="text-2xl font-bold tracking-tighter text-red-600">DEVMYLO-PROFILE</div>
        <div className="space-x-6 hidden md:flex text-gray-400 text-sm">
          <a href="#" className="hover:text-white transition">Projects</a>
          <a href="#" className="hover:text-white transition">Security Lab</a>
          <button className="border border-red-600 px-4 py-1 text-red-600 hover:bg-red-600 hover:text-white transition">Hire Me</button>
        </div>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Bypassing <br/><span className="text-red-600">Boundaries.</span>
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-md">
            Specializing in Network Resilience and DPI evasion for Airtel UG networks.
          </p>
          <div className="flex gap-4">
            <Shield className="text-red-600" size={32} />
            <Globe className="text-blue-500" size={32} />
            <Cpu className="text-green-500" size={32} />
          </div>
        </motion.div>

        <div className="bg-[#111] rounded-lg border border-gray-800 p-4 min-h-[300px] flex flex-col shadow-2xl">
          <div className="flex gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="text-green-400 mb-2 flex-1 overflow-y-auto font-mono">
            {">"} {terminalText}
          </div>
          <form onSubmit={handleCommand} className="flex border-t border-gray-800 pt-4">
            <span className="text-red-600 mr-2 font-bold tracking-tighter">guest@network-audit:~$</span>
            <input 
              autoFocus
              className="bg-transparent outline-none flex-1 text-gray-300"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </form>
        </div>
      </div>
    </div>
  );
}