import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PageTransition } from '../components/layout/PageTransition';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContact } from '@workspace/api-client-react';

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject is required"),
  message: z.string().min(10, "Message is too short")
});

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { mutate: submitContact, isPending } = useSubmitContact();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" }
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmitError(null);
    submitContact(
      { data: values },
      {
        onSuccess: () => {
          setIsSubmitted(true);
          form.reset();
        },
        onError: (err: unknown) => {
          const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
          setSubmitError(message);
        },
      }
    );
  }

  return (
    <PageTransition>
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex justify-center mb-6"><Breadcrumbs items={[{ label: 'Contact Us' }]} /></div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 text-foreground font-poppins tracking-tight">Let's Connect</h1>
            <p className="text-xl text-muted-foreground font-medium mb-12">
              Whether you want to partner with us, have a question, or just want to say hi — we'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 pb-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info & Map */}
            <div className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="glass-panel p-8 rounded-[32px]">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold font-poppins mb-2 text-lg">Head Office</h3>
                  <p className="text-muted-foreground">123 Inamigos Foundation Lane,<br/>Bandra West,<br/>Mumbai 400050, India</p>
                </div>
                
                <div className="glass-panel p-8 rounded-[32px]">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                    <Phone className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold font-poppins mb-2 text-lg">Phone</h3>
                  <p className="text-muted-foreground">+91 98765 43210<br/>+91 22 2345 6789</p>
                </div>
                
                <div className="glass-panel p-8 rounded-[32px]">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold font-poppins mb-2 text-lg">Email</h3>
                  <p className="text-muted-foreground">info@hopebridge.org<br/>partners@hopebridge.org</p>
                </div>

                <div className="glass-panel p-8 rounded-[32px]">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold font-poppins mb-2 text-lg">Working Hours</h3>
                  <p className="text-muted-foreground">Mon - Fri: 9:00 AM - 6:00 PM<br/>Sat - Sun: Closed</p>
                </div>
              </div>

              {/* Stylized Map Placeholder */}
              <div className="w-full h-64 rounded-[32px] bg-slate-100 dark:bg-slate-800 border border-border relative overflow-hidden group">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#14B8A6 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="w-4 h-2 bg-black/20 rounded-[100%] mt-2 blur-[2px]"></div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-card border border-border p-8 md:p-12 rounded-[40px] shadow-xl">
              <h2 className="text-3xl font-black font-poppins mb-8">Send a Message</h2>
              
              {isSubmitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <Check className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold font-poppins mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">Thank you for reaching out. We will get back to you shortly.</p>
                </motion.div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Name</FormLabel>
                          <FormControl><Input className="h-14 rounded-2xl bg-background" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl><Input type="email" className="h-14 rounded-2xl bg-background" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                    
                    <FormField control={form.control} name="subject" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <FormControl><Input className="h-14 rounded-2xl bg-background" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="message" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Message</FormLabel>
                        <FormControl>
                          <Textarea className="min-h-[150px] rounded-2xl resize-none bg-background py-4" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    {submitError && (
                      <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">{submitError}</p>
                    )}
                    <button type="submit" disabled={isPending} className="w-full py-5 rounded-2xl bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                      {isPending ? 'Sending…' : <><span>Send Message</span> <Send className="w-5 h-5" /></>}
                    </button>
                  </form>
                </Form>
              )}
            </div>

          </div>
        </div>
      </section>
    </PageTransition>
  );
}
