"use client";

import { ShieldCheck, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import Image from "next/image";

const trustCards = [
  "UP Govt. Registered",
  "80G Certified",
  "12A Certified",
  "Trusted by 1000+",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
      <Container>
        <div className="grid min-h-[650px] grid-cols-12 items-center gap-8 py-16">
          {/* LEFT */}

          <div className="col-span-5 space-y-6 text-white">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              <HeartHandshake className="h-4 w-4 text-yellow-400" />A
              Student-Led Initiative
            </div>

            <div>
              <h1 className="text-6xl font-bold leading-tight">Giving Wings</h1>

              <h1 className="text-6xl font-bold leading-tight">
                to <span className="text-yellow-400">Hope.</span>
              </h1>
            </div>

            <p className="max-w-md text-lg text-slate-300">
              Empowering underserved communities through education, healthcare,
              food, and youth-led initiatives.
            </p>

            <div className="flex gap-4">
              <Button className="bg-amber-400 px-8 py-6 text-base font-semibold hover:bg-amber-500">
                Donate Now
              </Button>

              <Button
                variant="outline"
                className="border-white/20 bg-white/10 px-8 py-6 text-base text-white backdrop-blur hover:bg-white/20"
              >
                Become a Volunteer
              </Button>
            </div>
          </div>

          {/* CENTER */}

          <div className="col-span-4 flex justify-center">
            <div className="relative h-[500px] w-[350px] overflow-hidden rounded-[32px] shadow-2xl">
              <Image
                src="/images/hero/hero_image.jpg"
                alt="NayePankh volunteers"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* RIGHT */}

          <div className="col-span-3 flex flex-col gap-4">
            {trustCards.map((card) => (
              <div key={card} className="rounded-2xl bg-white p-5 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-green-100 p-3">
                    <ShieldCheck className="h-5 w-5 text-green-600" />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-800">{card}</p>

                    <p className="text-sm text-slate-500">Verified & Trusted</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Curved Bottom Placeholder */}

      <div className="absolute bottom-0 left-0 h-20 w-full rounded-t-[100%] bg-white" />
    </section>
  );
}
