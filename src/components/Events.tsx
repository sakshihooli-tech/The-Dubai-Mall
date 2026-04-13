"use client";

import { motion } from "framer-motion";
import { Calendar, Users, MapPin, ArrowRight } from "lucide-react";
import VideoBackground from "./VideoBackground";

const venues = [
  {
    name: "Fashion Avenue Atrium",
    capacity: "5,000+",
    type: "High-End Activations",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
    video: "https://cdn.pixabay.com/video/2015/10/27/1192-143842659_large.mp4",
  },
  {
    name: "Star Atrium",
    capacity: "3,500+",
    type: "Concerts & Events",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800",
    video: "https://cdn.pixabay.com/video/2020/06/07/41344-428670417_large.mp4",
  },
  {
    name: "Outdoor Fountain Views",
    capacity: "10,000+",
    type: "Large Scale Spectacles",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800",
    video: "https://cdn.pixabay.com/video/2020/07/04/43632-436442654_large.mp4",
  },
];

export default function Events() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center bg-background overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent text-sm font-bold uppercase tracking-[0.4em] mb-4 block">
                A Global Stage
              </span>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-[1.1] uppercase">
                A PLATFORM FOR <br />
                <span className="text-accent">WORLD-CLASS EXPERIENCES</span>
              </h2>
              <p className="text-lg text-foreground/60 mb-12 font-medium">
                The Dubai Mall offers unparalleled opportunities for brands to 
                engage with a global audience through bespoke activations, 
                high-profile concerts, and immersive installations.
              </p>

              <div className="space-y-6 mb-12">
                {[
                  { icon: Calendar, text: "300+ Annual Major Events" },
                  { icon: Users, text: "Average 800k Daily Footfall" },
                  { icon: MapPin, text: "Prime Global Visibility" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-foreground/80">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center border border-accent/20">
                      <item.icon size={20} className="text-accent" />
                    </div>
                    <span className="font-bold text-sm uppercase tracking-widest">{item.text}</span>
                  </div>
                ))}
              </div>

              <button className="flex items-center gap-4 bg-white text-black px-10 py-5 rounded-full text-sm font-bold uppercase tracking-[0.2em] hover:bg-accent transition-colors group">
                Download Event Prospectus
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {venues.map((venue, i) => (
              <motion.div
                key={venue.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative h-48 rounded-2xl overflow-hidden border border-white/10"
              >
                <div className="absolute inset-0 z-0">
                  <VideoBackground src={venue.video} poster={venue.image} overlayOpacity={0.6} />
                </div>
                
                <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span className="text-accent text-[10px] font-black uppercase tracking-[0.3em] block mb-1">{venue.type}</span>
                      <h3 className="text-xl font-black text-white uppercase">{venue.name}</h3>
                    </div>
                    <div className="text-right">
                      <span className="text-white/40 text-[10px] uppercase font-bold block">Capacity</span>
                      <span className="text-lg font-bold text-white">{venue.capacity}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
