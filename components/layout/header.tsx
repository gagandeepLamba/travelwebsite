"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, ChevronsDown, Mail, MessageCircle, Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Container } from "@/components/layout/container";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from "@/components/icons/social-icons";
import { packageCategories, siteConfig, themeTours } from "@/lib/constants/site";
import { cn } from "@/lib/utils";
import { hasTestimonials } from "@/lib/data/testimonials";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "Hotel Booking", href: "/hotel-booking" },
  { label: "Flight Booking", href: "/flight-booking" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  ...(hasTestimonials ? [{ label: "Testimonials", href: "/testimonials" }] : []),
  { label: "FAQ", href: "/faq" },
];

const topbarSocialLinks = [
  { href: siteConfig.social.facebook, label: "Facebook", icon: FacebookIcon },
  { href: siteConfig.social.instagram, label: "Instagram", icon: InstagramIcon },
  { href: siteConfig.social.twitter, label: "Twitter", icon: TwitterIcon },
  { href: siteConfig.social.linkedin, label: "LinkedIn", icon: LinkedinIcon },
  { href: siteConfig.social.youtube, label: "YouTube", icon: YoutubeIcon },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="hidden bg-foreground text-background sm:block">
        <Container className="flex h-9 items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-1.5 opacity-90 transition-opacity hover:opacity-100"
            >
              <Mail className="size-3.5" />
              {siteConfig.contact.email}
            </a>
            <a
              href={siteConfig.contact.phoneHref}
              className="hidden items-center gap-1.5 opacity-90 transition-opacity hover:opacity-100 md:flex"
            >
              <Phone className="size-3.5" />
              {siteConfig.contact.phone}
            </a>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 opacity-90 transition-opacity hover:opacity-100 md:flex"
            >
              <MessageCircle className="size-3.5" />
              {siteConfig.contact.whatsapp}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            {topbarSocialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="opacity-80 transition-opacity hover:opacity-100"
              >
                <s.icon className="size-3.5" />
              </a>
            ))}
          </div>
        </Container>
      </div>

      <div
        className={cn(
          "w-full bg-primary transition-shadow duration-300",
          scrolled && "shadow-md shadow-black/10"
        )}
      >
        <Container className="flex h-14 items-center justify-between gap-4 sm:h-16">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-full bg-background px-2.5 py-1.5 shadow-sm sm:px-3.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/80 font-heading text-[13px] font-semibold tracking-tighter text-primary-foreground ring-1 ring-primary/15 sm:size-10 sm:text-sm">
              POT
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
                {siteConfig.shortName}
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Pvt. Ltd.
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className="rounded-full px-3 py-2 text-sm font-medium text-primary-foreground/90 transition-colors hover:bg-white/10 hover:text-primary-foreground"
            >
              Home
            </Link>

            <div className="group relative">
              <button
                className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-primary-foreground/90 transition-colors hover:bg-white/10 hover:text-primary-foreground"
                aria-haspopup="true"
              >
                Tours
                <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-0 top-full z-50 flex w-[36rem] translate-y-2 gap-1 rounded-2xl border border-border bg-popover p-2 opacity-0 shadow-xl ring-1 ring-foreground/5 transition-all duration-150 group-hover:visible group-hover:translate-y-1 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-1 group-focus-within:opacity-100">
                <div className="flex-1 border-r border-border pr-1">
                  <p className="px-3 pb-1 pt-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    By category
                  </p>
                  {packageCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/packages?category=${cat.slug}`}
                      className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-muted"
                    >
                      <span className="block text-sm font-medium text-foreground">
                        {cat.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {cat.description}
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/packages"
                    className="mt-1 block rounded-xl px-3 py-2 text-sm font-medium text-primary hover:bg-muted"
                  >
                    View all packages →
                  </Link>
                </div>
                <div className="flex-1 pl-1">
                  <p className="px-3 pb-1 pt-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Popular circuits
                  </p>
                  <ScrollHintList>
                    {themeTours.map((tour) => (
                      <Link
                        key={tour.href}
                        href={tour.href}
                        className="block rounded-xl px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                      >
                        {tour.label}
                      </Link>
                    ))}
                  </ScrollHintList>
                </div>
              </div>
            </div>

            {primaryLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-primary-foreground/90 transition-colors hover:bg-white/10 hover:text-primary-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button
              size="lg"
              className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90"
              nativeButton={false}
              render={<Link href="/contact" />}
            >
              Plan My Trip
            </Button>
          </div>

          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-primary-foreground hover:bg-white/10 hover:text-primary-foreground lg:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-sm">
            <SheetHeader>
              <SheetTitle>{siteConfig.name}</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 pb-4">
              {primaryLinks.map((link) => (
                <SheetClose
                  key={link.href}
                  render={
                    <Link
                      href={link.href}
                      className="rounded-xl px-3 py-3 text-base font-medium text-foreground hover:bg-muted"
                    />
                  }
                >
                  {link.label}
                </SheetClose>
              ))}
              <motion.div
                initial={false}
                className="mt-2 rounded-xl border border-border bg-muted/40 p-2"
              >
                <p className="px-2 pb-1 pt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Tour categories
                </p>
                {packageCategories.map((cat) => (
                  <SheetClose
                    key={cat.slug}
                    render={
                      <Link
                        href={`/packages?category=${cat.slug}`}
                        className="block rounded-lg px-2 py-2.5 text-sm font-medium text-foreground hover:bg-background"
                      />
                    }
                  >
                    {cat.label}
                  </SheetClose>
                ))}
              </motion.div>
              <motion.div
                initial={false}
                className="mt-2 rounded-xl border border-border bg-muted/40 p-2"
              >
                <p className="px-2 pb-1 pt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Popular circuits
                </p>
                {themeTours.map((tour) => (
                  <SheetClose
                    key={tour.href}
                    render={
                      <Link
                        href={tour.href}
                        className="block rounded-lg px-2 py-2.5 text-sm font-medium text-foreground hover:bg-background"
                      />
                    }
                  >
                    {tour.label}
                  </SheetClose>
                ))}
              </motion.div>
            </nav>
            <SheetFooterActions />
          </SheetContent>
        </Sheet>
        </Container>
      </div>
    </header>
  );
}

function SheetFooterActions() {
  return (
    <div className="mt-auto flex flex-col gap-2 border-t border-border p-4">
      <a
        href={siteConfig.contact.phoneHref}
        className="flex items-center justify-center gap-2 rounded-full border border-border py-2.5 text-sm font-medium text-foreground"
      >
        <Phone className="size-4" />
        {siteConfig.contact.phone}
      </a>
      <SheetClose
        render={
          <Link
            href="/contact"
            className="flex items-center justify-center rounded-full bg-primary py-2.5 text-sm font-semibold text-primary-foreground"
          />
        }
      >
        Plan My Trip
      </SheetClose>
    </div>
  );
}

/**
 * A scrolling list that makes the scroll obvious: a visible scrollbar, a fade
 * over the bottom edge and a "Scroll for more" hint, both of which disappear
 * once the end of the list is reached.
 */
function ScrollHintList({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  function update() {
    const el = ref.current;
    if (el) setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 4);
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      <div ref={ref} onScroll={update} className="visible-scrollbar max-h-80 overflow-y-auto pr-1">
        {children}
      </div>
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 bottom-0 flex h-14 items-end justify-center bg-gradient-to-t from-popover via-popover/85 to-transparent pb-1 transition-opacity duration-200 ${
          atEnd ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
          <ChevronsDown className="size-3.5 animate-bounce motion-reduce:animate-none" />
          Scroll for more
        </span>
      </div>
    </div>
  );
}
