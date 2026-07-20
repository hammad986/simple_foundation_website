import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PageTransition } from '../components/layout/PageTransition';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { CheckCircle2, Heart, Shield, Users, Lightbulb, Clock, Check, X } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitVolunteer } from '@workspace/api-client-react';

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  city: z.string().min(2, "City is required"),
  skills: z.string().min(5, "Please mention your skills"),
  message: z.string().optional()
});

const benefits = [
  { icon: Lightbulb, title: 'Skill Development', desc: 'Gain hands-on experience and develop leadership skills.' },
  { icon: Heart, title: 'Community Impact', desc: 'Make a real, tangible difference in people’s lives.' },
  { icon: Users, title: 'Networking', desc: 'Connect with like-minded individuals and professionals.' },
  { icon: Shield, title: 'Certificates', desc: 'Receive official recognition and certificates for your work.' },
];

export default function Volunteer() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { mutate: submitVolunteer, isPending } = useSubmitVolunteer();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "", email: "", phone: "", city: "", skills: "", message: ""
    }
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmitError(null);
    submitVolunteer(
      { data: values },
      {
        onSuccess: () => {
          setIsSubmitted(true);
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
      {/* HERO */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-slate-50 dark:bg-slate-900/30">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-primary">
            <path d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.8,-18.1,96.4,-3C96.1,12.1,89.5,26.9,80.1,39.6C70.7,52.3,58.5,62.8,44.8,70.9C31.1,79,15.5,84.6,0.3,84.1C-14.9,83.5,-29.8,76.8,-42.6,67.8C-55.4,58.8,-66,47.5,-73.9,34.4C-81.8,21.3,-87,6.4,-84.9,-7.7C-82.7,-21.8,-73.2,-35,-62.1,-45.5C-51,-56,-38.3,-63.8,-25.2,-71C-12.1,-78.2,1.3,-84.8,15.5,-81.9C29.7,-79,44.7,-76.4,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <Breadcrumbs items={[{ label: 'Volunteer' }]} />
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl font-black mb-6 text-foreground font-poppins tracking-tight">Become a Volunteer</h1>
              <p className="text-xl text-muted-foreground font-medium mb-8">
                Join our community of over 500 active changemakers. Dedicate your time, share your skills, and help us build a better world.
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <CheckCircle2 className="w-5 h-5" /> Flexible Hours
                </div>
                <div className="flex items-center gap-2 text-primary font-bold">
                  <CheckCircle2 className="w-5 h-5" /> Any Location
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square md:aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl">
                <img src="/volunteer-hero.jpg" alt="Volunteers" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black font-poppins">Why Volunteer With Us?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border p-8 rounded-[32px] text-center hover:border-primary/50 transition-colors shadow-sm hover:shadow-xl"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl mx-auto flex items-center justify-center text-primary mb-6">
                  <b.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-poppins">{b.title}</h3>
                <p className="text-muted-foreground">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="py-24 bg-primary relative overflow-hidden" id="register">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto glass-panel p-8 md:p-16 rounded-[40px] bg-white dark:bg-slate-900 border-none">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-black mb-4 font-poppins text-foreground">Registration Form</h2>
                    <p className="text-muted-foreground">Fill out the form below to take the first step towards becoming a Inamigos Foundation volunteer.</p>
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="name" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground">Full Name</FormLabel>
                            <FormControl><Input placeholder="John Doe" className="bg-background rounded-xl h-12" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="email" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground">Email Address</FormLabel>
                            <FormControl><Input type="email" placeholder="john@example.com" className="bg-background rounded-xl h-12" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="phone" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground">Phone Number</FormLabel>
                            <FormControl><Input placeholder="+91 98765 43210" className="bg-background rounded-xl h-12" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="city" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground">City of Residence</FormLabel>
                            <FormControl><Input placeholder="Mumbai" className="bg-background rounded-xl h-12" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </div>
                      
                      <FormField control={form.control} name="skills" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">Skills & Expertise</FormLabel>
                          <FormControl>
                            <Textarea placeholder="E.g., Teaching, Healthcare, Social Media, Event Management..." className="bg-background rounded-xl resize-none h-24" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />

                      <FormField control={form.control} name="message" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">Why do you want to join us? (Optional)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Share your motivation..." className="bg-background rounded-xl resize-none h-24" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />

                      {submitError && (
                        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">{submitError}</p>
                      )}
                      <button type="submit" disabled={isPending} className="w-full py-4 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-colors shadow-lg mt-4 disabled:opacity-60 disabled:cursor-not-allowed">
                        {isPending ? 'Submitting…' : 'Submit Application'}
                      </button>
                    </form>
                  </Form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Check className="w-12 h-12" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black mb-4 font-poppins text-foreground">Application Received!</h2>
                  <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto">
                    Thank you for stepping forward to make a difference. Our volunteer coordination team will review your application and contact you within 48 hours.
                  </p>
                  <button onClick={() => setIsSubmitted(false)} className="text-primary font-bold hover:underline">
                    Submit another response
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </section>

    </PageTransition>
  );
}
