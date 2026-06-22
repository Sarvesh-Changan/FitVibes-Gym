import React, { useState, useEffect } from "react";
import { GYM_CONTACT } from "../data";
import { MapPin, Phone, Clock, Instagram, ExternalLink, Send, Sparkles, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

interface ContactProps {
  selectedPlan: string;
}

export default function Contact({ selectedPlan }: ContactProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [fitnessGoal, setFitnessGoal] = useState("Muscle Building");
  const [membershipPlanState, setMembershipPlanState] = useState("12 Months");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  // Sync state from parent selection clicks
  useEffect(() => {
    if (selectedPlan) {
      setMembershipPlanState(selectedPlan);
    }
  }, [selectedPlan]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !phone) {
      setStatusMessage("Please enter at least your Name and Phone Number.");
      return;
    }

    // Format final text according to user request requirements
    const formatMessage = 
`Hello FitVibes Gym,

I would like to join your gym.

Name: ${name}
Phone: ${phone}
Fitness Goal: ${fitnessGoal}
Selected Membership: ${membershipPlanState}
Message: ${message || "No additional message."}

Please contact me.`;

    // Encode text for standard wa.me API link
    const encodedText = encodeURIComponent(formatMessage);
    const whatsappUrl = `https://wa.me/919082490649?text=${encodedText}`;

    setStatusMessage("Opening WhatsApp to send enquiry...");
    
    // Tiny delay to display notification before redirection
    setTimeout(() => {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      setStatusMessage("");
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Decorative accent layers */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/2 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
          <div className="flex items-center justify-center gap-2 text-gold text-xs font-bold tracking-[0.3em] mb-4 uppercase">
            <span className="h-[1px] w-8 bg-gold"></span>
            SECURE YOUR PROGRESS NOW
            <span className="h-[1px] w-8 bg-gold"></span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-6">
            Get In <span className="text-gold">Touch</span>
          </h2>
          
          <p className="font-sans text-base text-[#BDBDBD] font-light">
            Submit your enquiry below and our coordination team will immediately open a direct communication thread with you. Let’s map your physical blueprint.
          </p>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT SIDE: Coordinates & Contact info */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Box Header Coordinates */}
            <div className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-lg p-8 shadow-xl space-y-6">
              
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-sm bg-gold/10 flex items-center justify-center text-gold shadow-md">
                  <MapPin className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <h4 className="font-display font-medium text-gray-400 text-xs uppercase tracking-wide">Location</h4>
                  <p className="font-sans text-[11px] text-[#BDBDBD] uppercase tracking-wider font-semibold">Kalwa Gym Hub</p>
                </div>
              </div>

              <div className="pl-14 space-y-1">
                <h3 className="font-display font-black text-xl text-white leading-tight">
                  {GYM_CONTACT.address.line1}
                </h3>
                <p className="font-sans text-sm text-[#BDBDBD] font-light">{GYM_CONTACT.address.line2}</p>
                <p className="font-sans text-sm text-[#BDBDBD] font-light">{GYM_CONTACT.address.line3}</p>
                <p className="font-sans text-sm text-[#BDBDBD] font-light">{GYM_CONTACT.address.line4}</p>
              </div>

              <hr className="border-white/5" />

              {/* Working Hours widget */}
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-sm bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-medium text-gray-400 text-xs uppercase tracking-wide">Working Hours</h4>
                  <p className="font-sans text-sm text-white font-black uppercase tracking-wider mt-0.5">
                    {GYM_CONTACT.hours}
                  </p>
                </div>
              </div>

              <hr className="border-white/5" />

              {/* Dial coordinates */}
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-sm bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-medium text-gray-400 text-xs uppercase tracking-wide">Call Now</h4>
                  <a
                    href={`tel:${GYM_CONTACT.phone.replace(/\s+/g, "")}`}
                    className="font-sans text-base text-gold hover:underline font-black tracking-wider transition-colors"
                  >
                    {GYM_CONTACT.phone}
                  </a>
                </div>
              </div>

            </div>

            {/* Quick action buttons block */}
            <div className="grid grid-cols-2 gap-4">
              {/* Instagram CTA */}
              <a
                href={GYM_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 py-4 px-5 rounded-sm bg-[#111111]/80 hover:bg-white/5 text-xs font-display font-bold text-white uppercase tracking-wider border border-white/5 transition-all duration-300"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
                Instagram
                <ExternalLink className="w-3 h-3 text-gray-500" />
              </a>

              {/* Google Maps CTA */}
              <a
                href={GYM_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 py-4 px-5 rounded-sm bg-[#111111]/80 hover:bg-white/5 text-xs font-display font-bold text-white uppercase tracking-wider border border-white/5 transition-all duration-300"
              >
                <MapPin className="w-4 h-4 text-green-500" />
                Google Maps
                <ExternalLink className="w-3 h-3 text-gray-500" />
              </a>
            </div>

          </div>          {/* RIGHT SIDE: Enquiry Form */}
          <div className="lg:col-span-7 w-full">
            <form
              onSubmit={handleSendMessage}
              className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-lg p-6 sm:p-10 shadow-2xl relative"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold"></div>

              <h3 className="font-display font-black text-2xl text-white mb-2 tracking-tight">
                Send Enquiry
              </h3>
              <p className="font-sans text-xs text-[#BDBDBD] font-light mb-8 leading-relaxed">
                Fill in the secure form. Redirection executes automatically to WhatsApp for encrypted instant communication.
              </p>

              <div className="space-y-6">
                
                {/* Name */}
                <div>
                  <label className="block font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                    Full Name <span className="text-gold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your first & last name"
                    className="w-full bg-[#090909]/80 border border-white/5 focus:border-gold hover:border-white/20 text-white rounded-sm px-4 py-3.5 text-sm font-sans placeholder-gray-600 outline-none transition-colors"
                  />
                </div>

                {/* Grid row phone and details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Phone */}
                  <div>
                    <label className="block font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                      Phone Number <span className="text-gold">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 9876543210"
                      className="w-full bg-[#090909]/80 border border-white/5 focus:border-gold hover:border-white/20 text-white rounded-sm px-4 py-3.5 text-sm font-sans placeholder-gray-600 outline-none transition-colors"
                    />
                  </div>

                  {/* Goal Dropdown */}
                  <div>
                    <label className="block font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                      Fitness Goal
                    </label>
                    <div className="relative">
                      <select
                        value={fitnessGoal}
                        onChange={(e) => setFitnessGoal(e.target.value)}
                        className="w-full bg-[#090909]/80 border border-white/5 focus:border-gold text-white rounded-sm px-4 py-3.5 text-sm font-sans outline-none appearance-none cursor-pointer transition-colors"
                      >
                        <option value="Muscle Building">Muscle Building / Hypertrophy</option>
                        <option value="Fat Loss">Fat Loss / Caloric Reduction</option>
                        <option value="Weight Gain">Weight Gain / Strength Bulk</option>
                        <option value="Cardio & General fitness">Cardio Zone & General fitness</option>
                        <option value="Functional Training">Functional Agility Training</option>
                      </select>
                      <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-gray-500">
                        ▼
                      </div>
                    </div>
                  </div>

                </div>

                {/* Membership plan dropdown */}
                <div>
                  <label className="block font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                    Selected Subscription Plan
                  </label>
                  <div className="relative">
                    <select
                      value={membershipPlanState}
                      onChange={(e) => setMembershipPlanState(e.target.value)}
                      className="w-full bg-[#090909]/80 border border-white/5 focus:border-gold text-gold rounded-sm px-4 py-3.5 text-sm font-sans font-semibold outline-none appearance-none cursor-pointer transition-colors"
                    >
                      <option value="3 Months">3 Months — Without Personal Trainer</option>
                      <option value="6 Months">6 Months — Without Personal Trainer</option>
                      <option value="12 Months">12 Months (MOST POPULAR) — Without PT</option>
                      <option value="12 Months Elite">12 Months Elite — Includes Personal Training</option>
                    </select>
                    <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-gold">
                      ▼
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about details, free trial timings, steam availability..."
                    className="w-full bg-[#090909]/80 border border-white/5 focus:border-gold hover:border-white/20 text-white rounded-sm px-4 py-3.5 text-sm font-sans placeholder-gray-600 outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Redirect Status alerts */}
                {statusMessage && (
                  <div className="p-4 rounded-sm bg-gold/10 border border-gold/15 text-xs text-gold flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-gold shrink-0 animate-bounce" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full relative px-8 py-4 rounded-sm font-display font-black text-xs uppercase tracking-[0.15em] text-black bg-gold shadow-[0_0_20px_rgba(255,212,0,0.3)] hover:shadow-[0_0_30px_rgba(255,212,0,0.5)] transition-all duration-300 hover:scale-[1.01] flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" />
                  <span>SEND ENQUIRY ON WHATSAPP</span>
                </button>

              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
