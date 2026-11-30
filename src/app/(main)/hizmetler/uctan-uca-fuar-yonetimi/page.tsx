import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolutionPage from "@/components/services/SolutionPage";
import { getSolutionBySlug } from "@/data/solutions";

const SLUG = "uctan-uca-fuar-yonetimi";
const solution = getSolutionBySlug(SLUG);
const url = `https://leyonex.com/hizmetler/${SLUG}`;

export const metadata: Metadata = solution
  ? {
      title: solution.seoTitle,
      description: solution.metaDescription,
      alternates: { canonical: url },
      openGraph: { title: `${solution.seoTitle} | LEYONEX`, description: solution.metaDescription, url },
    }
  : {};

export default function Page() {
  if (!solution) notFound();
  return <SolutionPage solution={solution} />;
}
