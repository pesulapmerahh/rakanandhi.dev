"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useInView } from "motion/react";
import { Send, Mail } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui";
import { siteProfile } from "@/lib/site";

const contactSchema = z.object({
  name: z.string().min(2, "Nama terlalu pendek"),
  email: z.string().email("Email tidak valid"),
  message: z.string().min(10, "Pesan terlalu singkat"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });
  
  const [isSuccess, setIsSuccess] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const onSubmit = (data: ContactFormValues) => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.name}`);
    const body = encodeURIComponent(
      `Nama: ${data.name}\nEmail: ${data.email}\n\nPesan:\n${data.message}`
    );
    window.open(`mailto:${siteProfile.email}?subject=${subject}&body=${body}`, "_self");
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="contact" className="scroll-mt-24 py-32 bg-background relative overflow-hidden">
      {/* Decorative large background text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center opacity-5 pointer-events-none select-none z-0">
        <div className="font-heading font-black text-[30vw] leading-none tracking-tighter">HELLO</div>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column: Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="inline-block bg-neon text-black font-bold uppercase tracking-widest px-4 py-1 border-[3px] border-black brutal-shadow-sm mb-8 w-fit rotate-[-2deg]">
              Mari Berkolaborasi
            </div>
            
            <h2 className="font-heading text-6xl md:text-8xl font-black mb-8 leading-[0.9]">
              LET&apos;S WORK <br/>
              <span className="text-outline">TOGETHER</span>
            </h2>
            
            <p className="font-bold text-xl mb-12 leading-relaxed max-w-lg">
              Tertarik untuk berkolaborasi, memiliki proyek yang ingin didiskusikan, atau sekadar ingin menyapa? Jangan ragu untuk menghubungi saya!
            </p>
            
            {/* Social Links Highlight */}
            <div className="space-y-4">
              <a href={`mailto:${siteProfile.email}`} className="group flex items-center justify-between p-6 bg-card border-[4px] border-border brutal-shadow brutal-shadow-hover hover:bg-neon hover:text-black transition-all">
                <div className="flex items-center gap-4">
                  <Mail className="h-8 w-8" />
                  <span className="font-heading text-2xl font-black">Email Me</span>
                </div>
                <div className="font-bold text-lg hidden sm:block">{siteProfile.email}</div>
              </a>
              
              <div className="grid grid-cols-3 gap-4">
                <a href="https://instagram.com/rzl.r4ka" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center gap-2 p-6 bg-card border-[4px] border-border brutal-shadow brutal-shadow-hover hover:bg-[#E1306C] hover:text-white transition-colors">
                  <FaInstagram className="h-10 w-10" />
                  <span className="font-bold uppercase tracking-widest text-xs">Instagram</span>
                </a>
                <a href="https://github.com/pesulapmerahh" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center gap-2 p-6 bg-card border-[4px] border-border brutal-shadow brutal-shadow-hover hover:bg-foreground hover:text-background transition-colors">
                  <FaGithub className="h-10 w-10" />
                  <span className="font-bold uppercase tracking-widest text-xs">GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/raka-nandhi-rizaldi-751b36412/" target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center gap-2 p-6 bg-card border-[4px] border-border brutal-shadow brutal-shadow-hover hover:bg-[#0077B5] hover:text-white transition-colors">
                  <FaLinkedin className="h-10 w-10" />
                  <span className="font-bold uppercase tracking-widest text-xs">LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
          
          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Form background accent */}
            <div className="absolute top-4 left-4 w-full h-full bg-electric-blue border-[4px] border-border z-0" />
            
            <div className="bg-card border-[4px] border-border p-8 md:p-12 relative z-10">
              <h3 className="font-heading text-4xl font-black mb-8 border-b-[4px] border-border pb-4">KIRIM PESAN</h3>
              
              {isSuccess ? (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-lime border-[4px] border-black p-8 text-black text-center brutal-shadow"
                >
                  <div className="font-heading text-4xl font-black mb-4">EMAIL READY</div>
                  <p className="font-bold text-xl">Email client Anda sudah dibuka dengan isi pesan. Kirim dari aplikasi email untuk menyelesaikan kontak.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  <div className="space-y-3">
                    <label htmlFor="name" className="font-heading font-black text-xl uppercase tracking-wider">Nama Anda</label>
                    <input 
                      id="name"
                      {...register("name")}
                      className="w-full bg-background border-[4px] border-border p-4 font-bold text-lg focus:outline-none focus:ring-0 focus:border-neon focus:bg-neon/10 transition-colors brutal-shadow-sm"
                    placeholder="Raka Nandhi"
                    />
                    {errors.name && <p className="text-destructive font-bold bg-destructive/10 p-2 border-l-[4px] border-destructive">{errors.name.message}</p>}
                  </div>
                  
                  <div className="space-y-3">
                    <label htmlFor="email" className="font-heading font-black text-xl uppercase tracking-wider">Email Anda</label>
                    <input 
                      id="email"
                      type="email"
                      {...register("email")}
                      className="w-full bg-background border-[4px] border-border p-4 font-bold text-lg focus:outline-none focus:ring-0 focus:border-neon focus:bg-neon/10 transition-colors brutal-shadow-sm"
                    placeholder="nama@email.com"
                    />
                    {errors.email && <p className="text-destructive font-bold bg-destructive/10 p-2 border-l-[4px] border-destructive">{errors.email.message}</p>}
                  </div>
                  
                  <div className="space-y-3">
                    <label htmlFor="message" className="font-heading font-black text-xl uppercase tracking-wider">Pesan</label>
                    <textarea 
                      id="message"
                      {...register("message")}
                      rows={5}
                      className="w-full bg-background border-[4px] border-border p-4 font-bold text-lg focus:outline-none focus:ring-0 focus:border-neon focus:bg-neon/10 transition-colors brutal-shadow-sm resize-y"
                      placeholder="Tulis pesan Anda di sini..."
                    />
                    {errors.message && <p className="text-destructive font-bold bg-destructive/10 p-2 border-l-[4px] border-destructive">{errors.message.message}</p>}
                  </div>
                  
                  <Button type="submit" size="lg" className="w-full brutal-shadow-hover text-2xl h-16 bg-neon text-black hover:bg-[#c4d600]" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="animate-pulse">MEMBUKA EMAIL...</span>
                    ) : (
                      <>KIRIM PESAN <Send className="ml-3 h-6 w-6" /></>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
