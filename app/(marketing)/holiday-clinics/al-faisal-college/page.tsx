import { randomUUID } from "node:crypto";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { HeroLite } from "@/components/marketing/hero-lite";
import { Section } from "@/components/marketing/section";
import { StickerButton } from "@/components/marketing/sticker-button";
import { summerClinicsEnabled } from "@/lib/bookings/summer-clinics";
import collegeLogo from "@/public/al-faisal-college.png";
import { SummerSelector } from "../summer/selector";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Al-Faisal College Family Offer | Summer Holiday Clinics",
  description: "Al-Faisal College families pay $30 per child per day at Build Alpha Kids summer sports clinics in Casula and Auburn.",
  robots: { index: false, follow: false },
};

export default function AlFaisalCollegePage() {
  if (!summerClinicsEnabled()) notFound();

  return (
    <>
      <HeroLite
        label="Al-Faisal College family offer"
        eyebrow="22 December 2026 – 14 January 2027"
        title="Summer sports clinics for Al-Faisal College families"
        intro="Choose from six themed sports days in Casula and Auburn. Clinics are for kids aged 4–15 and run from 10 am to 1 pm."
      >
        <Image src={collegeLogo} alt="Al-Faisal College crest" className="mt-5 size-24 object-contain" />
        <p className="mt-4 text-xl font-extrabold text-[#111]">$30 per child, per day</p>
        <p className="mt-1 font-medium text-[#111]">Save $20 on the regular $50 single-day ticket.</p>
        {process.env.VERCEL_ENV !== "production" && <p className="mt-2">Sandbox checkout. Use test details only.</p>}
        <StickerButton href="#clinic-dates" className="mt-6">Choose clinic dates</StickerButton>
      </HeroLite>
      <Section id="clinic-dates" tabIndex={-1} aria-labelledby="clinic-dates-heading" className="scroll-mt-24 pt-14">
        <div className="mx-auto mb-5 max-w-3xl">
          <h2 id="clinic-dates-heading" className="font-heading text-2xl font-extrabold">Choose your dates</h2>
          <p className="mt-2">Pick dates for each child, add siblings and pay in one Square checkout. Your discount is applied automatically.</p>
        </div>
        <SummerSelector bookingKey={randomUUID()} schoolOffer />
      </Section>
    </>
  );
}
