import React, { useState } from "react";
import { motion, useInView } from "motion/react";
import { Copy, Download, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SectionHeader from "./SectionHeader";
import { profile } from "@/data/portfolio";
import { copyEmail, downloadCv } from "@/lib/actions";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

const contactMethods = [
  {
    key: "email",
    Icon: Mail,
    title: "Email",
    value: profile.email,
    hint: "Click to copy",
    HintIcon: Copy,
    onClick: copyEmail,
    ariaLabel: `Copy email address ${profile.email}`,
  },
  {
    key: "phone",
    Icon: Phone,
    title: "Phone",
    value: profile.phone,
    hint: "Tap to call",
    HintIcon: Phone,
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    ariaLabel: `Call ${profile.phone}`,
  },
  {
    key: "location",
    Icon: MapPin,
    title: "Location",
    value: profile.location,
    hint: "GMT+5:30",
  },
];

// One contact card. Renders as a button, a link or a plain block depending on
// whether the method has an action.
function ContactCard({ method }) {
  const { Icon, HintIcon, title, value, hint, onClick, href, ariaLabel } = method;

  const body = (
    <>
      <span className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 transition-transform group-hover:scale-110">
        <Icon className="h-7 w-7 sm:h-8 sm:w-8 text-primary" aria-hidden="true" />
      </span>
      <span className="block text-base sm:text-lg font-semibold text-foreground mb-1">
        {title}
      </span>
      <span className="block text-muted-foreground text-xs sm:text-sm break-all">
        {value}
      </span>
      {hint && (
        <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground/80 group-hover:text-primary transition-colors">
          {HintIcon && <HintIcon className="h-3 w-3" aria-hidden="true" />}
          {hint}
        </span>
      )}
    </>
  );

  const className =
    "relative block w-full p-5 sm:p-6 bg-card rounded-xl border border-border text-center transition-all duration-300 hover:border-primary/50 hover:shadow-lg touch-manipulation";

  return (
    <div className="relative group">
      {/* Glow behind the card on hover */}
      <div
        aria-hidden="true"
        className="absolute -inset-0.5 rounded-xl bg-linear-to-r from-primary/0 via-primary/40 to-primary/0 blur opacity-0 group-hover:opacity-100 transition duration-500"
      />
      {onClick ? (
        <button type="button" onClick={onClick} aria-label={ariaLabel} className={className}>
          {body}
        </button>
      ) : href ? (
        <a href={href} aria-label={ariaLabel} className={className}>
          {body}
        </a>
      ) : (
        <div className={className}>{body}</div>
      )}
    </div>
  );
}

function ContactForm({ onSent }) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Web3Forms access key from .env (see .env.example / EMAIL_SETUP.md).
    const accessKey = import.meta.env.VITE_WEB3FORM_ACCESS_KEY;
    if (!accessKey) {
      toast.error("Contact form isn't configured", {
        description: `Please email me directly at ${profile.email}.`,
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: `Portfolio Contact: ${formData.subject}`,
          message: formData.message,
          from_name: formData.name,
          to_email: profile.email,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message || "Failed to send message");

      toast.success("Message sent!", {
        description: "Thank you for reaching out! I'll get back to you soon.",
      });
      setFormData(EMPTY_FORM);
      onSent();
    } catch (error) {
      console.error("Failed to send email:", error);
      toast.error("Failed to send message", {
        description: `Please try again or email me at ${profile.email}.`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fields = [
    { id: "name", label: "Name", placeholder: "Your full name", autoComplete: "name" },
    { id: "email", label: "Email", type: "email", placeholder: "your.email@example.com", autoComplete: "email" },
    { id: "subject", label: "Subject", placeholder: "What's this about?" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-4">
        {fields.map((f) => (
          <div key={f.id} className="space-y-2">
            <Label htmlFor={f.id} className="text-sm font-medium text-foreground">
              {f.label} <span className="text-destructive">*</span>
            </Label>
            <Input
              id={f.id}
              name={f.id}
              type={f.type ?? "text"}
              placeholder={f.placeholder}
              autoComplete={f.autoComplete}
              value={formData[f.id]}
              onChange={handleChange}
              required
              className="h-11"
            />
          </div>
        ))}
        <div className="space-y-2">
          <Label htmlFor="message" className="text-sm font-medium text-foreground">
            Message <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Tell me about your project or inquiry..."
            value={formData.message}
            onChange={handleChange}
            required
            className="min-h-[140px] resize-none"
          />
        </div>
      </div>
      <DialogFooter className="gap-3 sm:gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onSent}
          disabled={isLoading}
          className="w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send className="h-4 w-4 ml-2" aria-hidden="true" />
            </>
          )}
        </Button>
      </DialogFooter>
    </form>
  );
}

function ContactMe() {
  const [open, setOpen] = useState(false);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="bg-background py-12 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          title="Get In Touch"
          subtitle="Let's collaborate and create something amazing together"
          isInView={isInView}
        />

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12"
        >
          {contactMethods.map((method) => (
            <ContactCard key={method.key} method={method} />
          ))}
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="text-center mb-6 sm:mb-8"
        >
          <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">
            Connect With Me
          </h3>
          <div className="flex justify-center gap-3 sm:gap-4">
            <Button
              asChild
              variant="outline"
              size="icon"
              className="w-12 h-12 sm:w-10 sm:h-10 hover:bg-primary hover:text-primary-foreground"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <SiGithub className="h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="icon"
              className="w-12 h-12 sm:w-10 sm:h-10 hover:bg-primary hover:text-primary-foreground"
            >
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center pt-2 sm:pt-4"
        >
          <Button
            className="w-full sm:w-auto min-w-[200px] h-12 sm:h-10 text-base sm:text-sm"
            size="lg"
            onClick={downloadCv}
          >
            <Download className="h-5 w-5 mr-2" aria-hidden="true" />
            Download CV
          </Button>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="w-full sm:w-auto min-w-[200px] h-12 sm:h-10 text-base sm:text-sm"
                size="lg"
              >
                <Mail className="h-5 w-5 mr-2" aria-hidden="true" />
                Send a Message
              </Button>
            </DialogTrigger>
            <DialogContent
              data-lenis-prevent
              className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto"
            >
              <DialogHeader className="space-y-3">
                <DialogTitle className="text-2xl font-bold text-foreground">
                  Send Me a Message
                </DialogTitle>
                <DialogDescription className="text-base text-muted-foreground">
                  Fill out the form below and I'll get back to you as soon as
                  possible.
                </DialogDescription>
              </DialogHeader>
              <ContactForm onSent={() => setOpen(false)} />
            </DialogContent>
          </Dialog>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactMe;
