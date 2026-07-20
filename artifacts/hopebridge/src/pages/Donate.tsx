import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PageTransition } from '../components/layout/PageTransition';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Heart, ShieldCheck, Check, DollarSign } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useSubmitDonation } from '@workspace/api-client-react';

const presetAmounts = [500, 1000, 2500, 5000, 10000];

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone number is required"),
  panNumber: z.string().optional()
});

export default function Donate() {
  const [type, setType] = useState<'onetime' | 'monthly'>('onetime');
  const [amount, setAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isCustom, setIsCustom] = useState(false);
  const [cause, setCause] = useState('General Fund');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { mutate: submitDonation, isPending } = useSubmitDonation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", panNumber: "" }
  });

  const handleAmountSelect = (val: number) => {
    setIsCustom(false);
    setAmount(val);
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsCustom(true);
    setCustomAmount(e.target.value);
    const num = parseInt(e.target.value);
    if (!isNaN(num)) setAmount(num);
    else setAmount(0);
  };

  const calculateImpact = (amt: number) => {
    if (amt < 1000) return `Provide school supplies for ${Math.floor(amt/250)} children.`;
    if (amt < 5000) return `Fund health checkups for ${Math.floor(amt/500)} families.`;
    return `Support a full community development program.`;
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmitError(null);
    submitDonation(
      {
        data: {
          ...values,
          amount,
          donationType: type,
          cause,
        },
      },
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
      <section className="pt-32 pb-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="container px-4 md:px-6">
          <Breadcrumbs items={[{ label: 'Donate' }]} />
          
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Col - Messaging */}
            <div>
              <h1 className="text-5xl md:text-7xl font-black mb-6 font-poppins text-foreground">Your Gift Brings Hope.</h1>
              <p className="text-xl text-muted-foreground font-medium mb-10 leading-relaxed">
                100% of your donation directly funds our programs across India. Together, we can create a world where everyone has access to education, healthcare, and opportunity.
              </p>

              <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-3xl p-8 mb-10">
                <h3 className="text-xl font-bold font-poppins text-primary mb-2">Impact Calculator</h3>
                <div className="text-3xl font-black text-foreground mb-4">₹{amount.toLocaleString()}</div>
                <p className="text-lg text-muted-foreground flex items-center">
                  <Check className="w-5 h-5 text-green-500 mr-2 shrink-0" /> 
                  {calculateImpact(amount)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3 text-muted-foreground font-medium">
                  <ShieldCheck className="w-6 h-6 text-primary" /> Secure Payment
                </div>
                <div className="flex items-center gap-3 text-muted-foreground font-medium">
                  <DollarSign className="w-6 h-6 text-primary" /> 80G Tax Exemption
                </div>
              </div>
            </div>

            {/* Right Col - Donation Form */}
            <div className="bg-card border border-border rounded-[40px] p-8 md:p-10 shadow-2xl relative">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div key="donate-form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    
                    {/* Toggle */}
                    <div className="flex bg-muted rounded-full p-1 mb-8">
                      <button 
                        onClick={() => setType('onetime')}
                        className={`flex-1 py-3 rounded-full text-sm font-bold transition-all ${type === 'onetime' ? 'bg-white dark:bg-slate-800 shadow text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Give Once
                      </button>
                      <button 
                        onClick={() => setType('monthly')}
                        className={`flex-1 py-3 rounded-full text-sm font-bold transition-all ${type === 'monthly' ? 'bg-white dark:bg-slate-800 shadow text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        Monthly
                      </button>
                    </div>

                    {/* Amounts */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {presetAmounts.map(preset => (
                        <button
                          key={preset}
                          onClick={() => handleAmountSelect(preset)}
                          className={`py-3 rounded-2xl font-bold border-2 transition-all ${!isCustom && amount === preset ? 'border-primary bg-primary/10 text-primary' : 'border-border text-foreground hover:border-primary/30'}`}
                        >
                          ₹{preset}
                        </button>
                      ))}
                      <button
                        onClick={() => setIsCustom(true)}
                        className={`py-3 rounded-2xl font-bold border-2 transition-all ${isCustom ? 'border-primary bg-primary/10 text-primary' : 'border-border text-foreground hover:border-primary/30'}`}
                      >
                        Custom
                      </button>
                    </div>

                    {isCustom && (
                      <div className="mb-8">
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">₹</span>
                          <input 
                            type="number" 
                            value={customAmount} 
                            onChange={handleCustomChange}
                            placeholder="Enter amount"
                            className="w-full bg-background border-2 border-border rounded-2xl py-4 pl-10 pr-4 font-bold text-lg focus:border-primary focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    {/* Cause Selection */}
                    <div className="mb-8">
                      <label className="block text-sm font-bold text-muted-foreground mb-3 uppercase tracking-wider">Select Cause</label>
                      <select 
                        value={cause}
                        onChange={(e) => setCause(e.target.value)}
                        className="w-full bg-background border border-border rounded-2xl py-4 px-4 font-medium focus:border-primary focus:outline-none"
                      >
                        <option>General Fund (Most Needed)</option>
                        <option>Education</option>
                        <option>Healthcare</option>
                        <option>Women Empowerment</option>
                        <option>Environment</option>
                      </select>
                    </div>

                    <hr className="border-border my-8" />

                    {/* Personal Info */}
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                        <FormField control={form.control} name="name" render={({ field }) => (
                          <FormItem>
                            <FormControl><Input placeholder="Full Name" className="h-14 rounded-2xl bg-background" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <div className="grid grid-cols-2 gap-5">
                          <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem>
                              <FormControl><Input type="email" placeholder="Email" className="h-14 rounded-2xl bg-background" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="phone" render={({ field }) => (
                            <FormItem>
                              <FormControl><Input placeholder="Phone" className="h-14 rounded-2xl bg-background" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                        <FormField control={form.control} name="panNumber" render={({ field }) => (
                          <FormItem>
                            <FormControl><Input placeholder="PAN Number (for 80G tax receipt)" className="h-14 rounded-2xl bg-background uppercase" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />

                        {submitError && (
                          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">{submitError}</p>
                        )}
                        <button type="submit" disabled={isPending} className="w-full mt-6 py-5 rounded-2xl bg-primary text-white font-black text-lg hover:bg-primary/90 transition-all shadow-xl hover:shadow-primary/30 flex items-center justify-center gap-2 group disabled:opacity-60 disabled:cursor-not-allowed">
                          {isPending ? 'Processing…' : <><span>Donate ₹{amount.toLocaleString()}</span> <Heart className="w-5 h-5 group-hover:scale-125 transition-transform" /></>}
                        </button>
                      </form>
                    </Form>
                  </motion.div>
                ) : (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
                    <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Heart className="w-12 h-12 fill-current" />
                    </div>
                    <h2 className="text-3xl font-black mb-4 font-poppins">Thank You!</h2>
                    <p className="text-muted-foreground mb-8">
                      Your generous donation of ₹{amount.toLocaleString()} has been processed successfully. A tax receipt has been sent to your email.
                    </p>
                    <button onClick={() => setIsSubmitted(false)} className="text-primary font-bold hover:underline">
                      Make another donation
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>
    </PageTransition>
  );
}
