"use client"; // This component needs to be a Client Component for framer-motion

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Divider } from "@/components/ui/divider";
import { Infinity } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HomePage() {
  // const heroRef = useRef(null);
  // const { scrollYProgress } = useScroll({
  //   target: heroRef,
  //   offset: ["start start", "end start"], // Start animation when hero starts, end when hero ends
  // });

  // Animate opacity from 1 to 0.2 as user scrolls past the hero
  // const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);
  // Animate y position from 0 to 50px (subtle parallax)
  // const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="flex flex-col min-h-[100dvh] bg-black text-text-light">
      {/* Header */}
      <header className="px-4 lg:px-6 h-16 flex items-center bg-black text-text-light  sticky top-0 z-50">
        <Link href="#" className="flex items-center gap-2">
          {/* Logo image */}
          <Image
            src="/GLS-preview.png"
            alt="Gameloop Studios"
            width={120}
            height={80}
            className="h-full w-auto max-h-[80px] object-contain"
          />
        </Link>

        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            href="#about"
            className="text-sm font-medium text-text-light hover:text-red-800 transition-colors"
          >
            ABOUT
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium text-text-light hover:text-red-800 transition-colors"
          >
            CONTACT
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        {/* <section
          id="hero"
          ref={heroRef}
          className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-br from-dark-primary to-[#1A1A2E] text-text-light overflow-hidden"
        >
          <motion.div
            style={{ y }} // Apply subtle vertical movement
            className="absolute inset-0 z-0"
          >
            <Image
              src="/placeholder.svg?height=800&width=1200"
              width="1200"
              height="800"
              alt="Hero Background"
              className="object-cover w-full h-full opacity-20" // Make background image subtle
            />
          </motion.div>
          <div className="container px-4 md:px-6 relative z-10">
            <motion.div
              style={{ opacity }} // Apply fade animation
              className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px] items-center"
            >
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    GAMELOOP STUDIOS: Crafting Immersive Worlds
                  </h1>
                  <p className="max-w-[600px] text-text-light/80 md:text-xl">
                    We are a passionate team dedicated to developing innovative
                    and culturally rich gaming experiences. Join us on our
                    journey!
                  </p>
                </div>
                <div className="flex flex-row">
                  <Button
                    asChild
                    className="bg-[url('/button-bg.png')] hover:bg-[url('/button-bg-hover.png')] bg-cover bg-center transition-all duration-300"
                  >
                    <Link href="#about">LEARN MORE</Link>
                  </Button>
                   
                </div>
              </div>
              <Image
                src="/coming-soom.jpg?height=550&width=600"
                width="600"
                height="550"
                alt="Hero Image"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </motion.div>
          </div>
        </section> */}

        {/* root section */}

        <section className="min-h-[250px] bg-black flex items-center justify-center text-white text-center">
          <h2 className="text-2xl md:text-4xl font-serif">
            Rooted in Culture: Powered by Play.
          </h2>
        </section>
        <Divider />

        {/* About Section */}
        <section
          id="about"
          className="w-full py-12 md:py-24 lg:py-32 bg-black text-text-light scroll-mt-14"
        >
          <div className="container px-4 md:px-6 text-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                About GAMELOOP STUDIOS
              </h2>
              <p className="mx-auto max-w-[900px] text-text-light/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We Are Digital Artisans We meticulously weave the threads of
                regional culture, its art, its music, its timeless stories of
                skill and honor into the very fabric of our games. Our gameplay
                is modern and built for mastery, but its heart is fueled by
                heritage. Every element is a deliberate choice, designed to be
                not only fun, but culturally resonant and deeply meaningful.
              </p>
              <p className="mx-auto max-w-[900px] text-text-light/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                This is the <span className="font-bold">"GameLoop"</span> we are
                committed to building. It is a self-reinforcing cycle where play
                fosters pride, pride inspires mastery, and mastery deepens the
                connection to one's culture.
              </p>
              <p className="font-bold">
                We don't just build games, we build gateways to regional honor,
                inviting players worldwide to champion a legacy.
              </p>
            </div>
          </div>
        </section>
        <Divider />

        {/* Features Section */}
        <section
          id="features"
          className="w-full py-12 md:py-24 lg:py-32 bg-black text-text-light"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Our Vision & Approach
                </h2>
                <p className="max-w-[900px] text-text-light/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Where Force Meets Focus, and Pride is the Rebound.
                </p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6 px-4 py-6 max-w-7xl mx-auto">
              {/* Left Side - Image */}
              <div className="w-full lg:w-1/2 flex justify-center">
                <Image
                  src="/coming-soom.jpg?height=550&width=600"
                  width={500}
                  height={400}
                  alt="Hero Image"
                  className="w-full max-w-md rounded-xl object-cover"
                />
              </div>

              {/* Right Side - Text */}
              <div className="w-full lg:w-1/2 text-center lg:text-left">
                <p className="text-text-light/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  You are not just a player, you are a Virtuoso representing a
                  unique style, a regional approach to the board that has been
                  perfected over generations. Your every flick is a calculated
                  move, your every rebound a stroke of genius. You don't just
                  play to win, you play to honor a legacy, competing to prove
                  your region's mastery is second to none. Feel the pride of
                  your homeland guide your hand as you line up the perfect shot.
                </p>
                <p className="font-bold py-4">
                  When the final piece is claimed, which region's name will be
                  left standing?
                </p>
              </div>
            </div>
          </div>
        </section>
        <Divider />
        {/* Call to Action Section */}
        <section
          id="contact"
          className="w-full py-12 md:py-24 lg:py-32 bg-black text-text-light
          "
        >
          {/* border-t border-border-subtle */}
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Stay connected with GAMELOOP STUDIOS!
              </h2>
              <p className="mx-auto max-w-[600px] text-text-light/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Follow us on LinkdIn to keep up with our journey as we bring new
                worlds to life. Be part of our story and get the latest updates!
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <form className="flex gap-2">
                {/* <Input
                  type="email"
                  placeholder="Enter your email"
                  className="max-w-lg flex-1 bg-dark-primary border-border-subtle text-text-light placeholder:text-text-light/60 focus:border-accent-gold"
                />
                <Button
                  type="submit"
                  className="bg-[url('/button-bg.png')] hover:bg-[url('/button-bg-hover.png')] bg-cover bg-center transition-all duration-300"
                >
                  SIGN UP
                </Button> */}
              </form>
              <p className="text-sm text-text-light/70">
                For any inquiries, please reach out to us at{" "}
                <Link
                  href="mailto:contact@gameloopstudios.com"
                  className="underline underline-offset-2 text-red-500 hover:text-red-800"
                >
                  contact@gameloopstudios.com
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 bg-black text-text-light ">
        <p className="text-xs text-text-light/70">
          &copy; 2025 GAMELOOP STUDIOS. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <p className="text-xs text-text-light hover:underline hover:text-red-800 underline-offset-4 transition-colors">
            Privacy Policy
          </p>
          <p className="text-xs text-text-light hover:underline  hover:text-red-800 underline-offset-4 transition-colors">
            Terms of Service
          </p>
        </nav>
      </footer>
    </div>
  );
}
