import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  FileText,
  FileSignature,
  PenTool,
  Scale,
  Stamp,
  CreditCard,
  Clock,
  CheckCircle2,
  Search,
  ChevronRight,
  MessageCircle,
  Mail,
  Phone,
  IndianRupee,
  Building2,
  Users,
  Sparkles,
  FilePlus2,
} from "lucide-react";

/* --- Simple local UI primitives (replaceable later) --- */
function Button({ children, className = "", variant = "primary", ...props }) {
  const base = "inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium";
  const v = variant === "outline"
    ? "border border-slate-200 bg-white text-slate-900"
    : "bg-slate-900 text-white";
  return <button className={`${base} ${v} ${className}`} {...props}>{children}</button>;
}
function Card({ children, className = "" }) {
  return <div className={`bg-white rounded-2xl border border-slate-200 p-4 ${className}`}>{children}</div>;
}
function CardHeader({ children }) { return <div className="mb-2">{children}</div>; }
function CardContent({ children }) { return <div>{children}</div>; }
function CardTitle({ children }) { return <div className="font-semibold">{children}</div>; }
function CardDescription({ children }) { return <div className="text-sm text-slate-500">{children}</div>; }
function Badge({ children, className = "" }) { return <span className={`inline-flex items-center gap-1 px-2 py-1 rounded ${className} bg-slate-100 text-xs`}>{children}</span>; }
function Input(props) { return <input className="border border-slate-200 rounded px-3 py-2 w-full" {...props} />; }
function Dialog({ children }) { return <div>{children}</div>; }
function Tabs({ children }) { return <div>{children}</div>; }
function TabsList({ children }) { return <div className="flex gap-2">{children}</div>; }
function TabsTrigger({ children }) { return <button className="px-3 py-1 rounded border">{children}</button>; }
function TabsContent({ children }) { return <div className="mt-3">{children}</div>; }
function Tooltip({ children }) { return <div>{children}</div>; }
function TooltipProvider({ children }) { return <div>{children}</div>; }
function Accordion({ children }) { return <div>{children}</div>; }
function AccordionItem({ children }) { return <div className="mb-2">{children}</div>; }
function AccordionTrigger({ children }) { return <div className="font-medium cursor-pointer">{children}</div>; }
function AccordionContent({ children }) { return <div className="text-sm text-slate-600 mt-1">{children}</div>; }

export default function App() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen">
      <div className="w-full bg-slate-900 text-white text-sm">
        <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-center gap-2">
          <Sparkles className="h-4 w-4" />
          <p>Launch offer: First document free with code <strong>LAUNCH100</strong></p>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 grid place-items-center rounded-xl bg-slate-900 text-white font-bold">LD</div>
            <div className="font-semibold text-lg tracking-tight">LawDrafts<span className="text-slate-400">.in</span></div>
            <Badge className="ml-2">India-first</Badge>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#how" className="hover:text-slate-600">How it works</a>
            <a href="#templates" className="hover:text-slate-600">Templates</a>
            <a href="#pricing" className="hover:text-slate-600">Pricing</a>
            <a href="#faq" className="hover:text-slate-600">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <TooltipProvider>
              <Tooltip>
                <Button variant="outline" size="sm" className="hidden sm:inline-flex">
                  <Phone className="mr-2 h-4 w-4" /> Support
                </Button>
              </Tooltip>
            </TooltipProvider>
            <Dialog>
              <Button variant="outline" size="sm">Sign in</Button>
            </Dialog>
            <a href="#start">
              <Button className="rounded-2xl">Start drafting</Button>
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-8 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Legal documents in minutes. <span className="text-slate-500">Valid in India.</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-xl">
              Answer a few questions. Our AI builds a compliant draft instantly — affidavits, rent agreements, power of attorney, NDAs, wills, and more.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button size="lg" className="rounded-2xl">
                <FilePlus2 className="mr-2 h-5 w-5" /> Create your first draft
              </Button>
              <Button size="lg" variant="outline" className="rounded-2xl">See templates</Button>
              <Badge className="bg-emerald-600">Starting ₹199</Badge>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <ShieldCheck className="h-4 w-4" /> Lawyer-reviewed base templates
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-slate-700" />
                <span className="text-sm text-slate-600">Secure payments via Razorpay</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-slate-700" />
                <span className="text-sm text-slate-600">Average time to draft: 5–7 min</span>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Search className="h-5 w-5" /> Quick Start</CardTitle>
                <CardDescription>Pick a template to start drafting</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs>
                  <TabsList>
                    <TabsTrigger>Rent</TabsTrigger>
                    <TabsTrigger>Affidavit</TabsTrigger>
                    <TabsTrigger>POA</TabsTrigger>
                  </TabsList>
                  <TabsContent>
                    <div className="rounded-xl border border-slate-200 p-4">
                      <div className="font-semibold">Leave & License Agreement</div>
                      <ul className="mt-2 text-sm text-slate-600 list-disc pl-5 space-y-1">
                        <li>Maharashtra compliant</li>
                        <li>Owner/Tenant flow</li>
                        <li>e-Registration ready</li>
                      </ul>
                      <div className="mt-3"><Button variant="outline">Use template</Button></div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="py-6">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          <TrustBadge icon={<ShieldCheck className="h-5 w-5" />} title="Data encrypted" caption="Bank-grade security" />
          <TrustBadge icon={<Stamp className="h-5 w-5" />} title="Stamp & Notary help" caption="State-wise guidance" />
          <TrustBadge icon={<Scale className="h-5 w-5" />} title="Compliant in India" caption="Reviewed by lawyers" />
          <TrustBadge icon={<FileSignature className="h-5 w-5" />} title="eSign ready" caption="Aadhaar OTP flow" />
        </div>
      </section>

      <section id="templates" className="py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Popular templates</h2>
            <a className="text-sm text-slate-600 hover:text-slate-900 inline-flex items-center" href="#">
              View all <ChevronRight className="ml-1 h-4 w-4" />
            </a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <DocCard icon={<FileText />} title="Leave & License (Rent)" points={["Maharashtra e-reg ready","Police intimation add-on","Owner/Tenant variants"]} />
            <DocCard icon={<PenTool />} title="Non-Disclosure Agreement" points={["Mutual or one-way","IP protection clauses","Governing law: India"]} />
            <DocCard icon={<FileSignature />} title="General/Special POA" points={["Property/Banking use","Validity & revocation","2-witness format"]} />
            <DocCard icon={<ShieldCheck />} title="Affidavits (All)" points={["Name/DOB/Address","Lost document","Single status"]} />
            <DocCard icon={<Building2 />} title="Company Documents" points={["Founders' agreement","Consulting contract","ESOP letters"]} />
            <DocCard icon={<Users />} title="Family & Personal" points={["Will","Gift deed","Child travel consent"]} />
          </div>
        </div>
      </section>

      <section id="how" className="py-12 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8">How it works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Step num={1} title="Choose template" desc="Pick from 50+ lawyer-reviewed formats" />
            <Step num={2} title="Answer questions" desc="Guided, plain-English inputs" />
            <Step num={3} title="AI builds your draft" desc="Tailored to your facts & state" />
            <Step num={4} title="Download & eSign" desc="PDF/Word + Aadhaar eSign option" />
          </div>
        </div>
      </section>

      <section id="pricing" className="py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8">Simple pricing</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <PriceCard label="Per document" price="199" subtitle="Pay as you go" features={["Any single document","Editing for 7 days","PDF & DOCX export"]} cta="Create now" />
            <PriceCard label="Pro" highlight price="999" subtitle="per month" features={["Unlimited drafts","All templates","Aadhaar eSign credits (5)","Priority support"]} cta="Start free trial" />
            <PriceCard label="Business" price="4999" subtitle="per month" features={["Team seats (5)","Custom branding","API access","Dedicated manager"]} cta="Talk to sales" />
          </div>
          <p className="text-xs text-slate-500 mt-3">All prices in INR inclusive of GST as applicable.</p>
        </div>
      </section>

      <section className="py-12 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <Testimonial name="Sneha, Mumbai" text="Took me under 10 minutes to draft a rent agreement that passed e-registration smoothly." />
            <Testimonial name="Rahul, Pune" text="Name change affidavit was spot on. The notary checklist saved me a trip." />
            <Testimonial name="Zenia, Bangalore" text="Way cheaper and faster than walking into a cyber café + stamp vendor." />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4">
          <Card>
            <CardHeader>
              <CardTitle>Get early access to new templates</CardTitle>
              <CardDescription>We’ll email you when we launch new documents and state-wise updates.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => { e.preventDefault(); alert(`Thanks! We'll reach out at ${email}.`); setEmail(""); }}>
                <Input type="email" placeholder="you@company.com" value={email} onChange={(e)=>setEmail(e.target.value)} required />
                <Button type="submit"><Mail className="mr-2 h-4 w-4" /> Notify me</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="faq" className="py-12 bg-slate-50">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Frequently asked questions</h2>
          <Accordion>
            <AccordionItem>
              <AccordionTrigger>Are these documents valid in India?</AccordionTrigger>
              <AccordionContent>Yes. We use lawyer-reviewed base templates and map state-specific requirements where relevant. You should still get complex matters reviewed by a qualified advocate.</AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>Do you help with stamp paper and notary?</AccordionTrigger>
              <AccordionContent>We provide guidance and formats for the correct stamp duty and notary/witness requirements. In select cities we’re onboarding partners for doorstep stamp paper delivery.</AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>Can I eSign with Aadhaar?</AccordionTrigger>
              <AccordionContent>Yes. Pro and Business plans include eSign credits. You can also buy additional credits as an add-on.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <footer className="border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 grid place-items-center rounded-xl bg-slate-900 text-white font-bold">LD</div>
              <span className="font-semibold">LawDrafts.in</span>
            </div>
            <p className="mt-3 text-sm text-slate-500 max-w-xs">DIY legal documents for India. Simple, fast, and affordable.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#">About</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#">Terms</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Refund policy</a></li>
              <li><a href="#">Disclaimer</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Get in touch</h4>
            <div className="space-y-2 text-sm text-slate-600">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@lawdrafts.in</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 98XX-XXX-XXX</p>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} LawDrafts.in • Made in India</div>
      </footer>

      <button className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-4 py-3 shadow-xl hover:shadow-2xl" onClick={()=>alert("Chat widget coming soon! 😄")} aria-label="Open chat">
        <MessageCircle className="h-5 w-5" /> Chat
      </button>
    </div>
  );
}

/* --- small helper components used above --- */
function TrustBadge({ icon, title, caption }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
      <div className="text-slate-700">{icon}</div>
      <div>
        <div className="text-sm font-medium">{title}</div>
        <div className="text-xs text-slate-500">{caption}</div>
      </div>
    </div>
  );
}
function DocCard({ icon, title, points }) {
  return (
    <Card className="rounded-2xl hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base"><span className="text-slate-700">{icon}</span> {title}</CardTitle>
        <CardDescription>Everything you need to be compliant</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="text-sm text-slate-600 list-disc pl-5 space-y-1">
          {points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
        <div className="mt-4"><Button className="w-full" variant="primary"><FilePlus2 className="mr-2 h-4 w-4" /> Start draft</Button></div>
      </CardContent>
    </Card>
  );
}
function Step({ num, title, desc }) {
  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-6">
      <div className="absolute -top-3 -left-3 h-10 w-10 grid place-items-center rounded-xl bg-slate-900 text-white font-bold shadow">{num}</div>
      <div className="mt-4">
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-slate-600 mt-1">{desc}</div>
      </div>
    </div>
  );
}
function PriceCard({ label, price, subtitle, features, cta, highlight }) {
  return (
    <Card className={`rounded-2xl h-full ${highlight ? "ring-2 ring-slate-900" : ""}`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {highlight && <Badge className="bg-slate-900 text-white">Best value</Badge>}
          {label}
        </CardTitle>
        <CardDescription>{subtitle}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-1">
          <IndianRupee className="h-6 w-6" />
          <span className="text-4xl font-extrabold tracking-tight">{price}</span>
          {subtitle && <span className="text-slate-500 mb-1">/{subtitle.includes("month") ? "mo" : "doc"}</span>}
        </div>
        <ul className="mt-4 text-sm text-slate-600 space-y-2">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" /> {f}</li>
          ))}
        </ul>
        <div className="mt-6"><Button className="w-full">{cta}</Button></div>
      </CardContent>
    </Card>
  );
}
function Testimonial({ name, text }) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="pt-6">
        <p className="text-slate-700">“{text}”</p>
        <div className="mt-4 text-sm text-slate-500">— {name}</div>
      </CardContent>
    </Card>
  );
}
