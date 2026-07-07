import Link from "next/link";
import { Button } from "@/components/ui/button";
import { imageBank } from "@/lib/site-data";
import { PageHero } from "@/components/site/page-hero";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="Lost path"
        title="This trail does not lead anywhere."
        intro="Return to the retreat experience and continue exploring Paddy's Paradise."
        image={imageBank.wetlands}
      />
      <section className="section-padding">
        <div className="container-luxury">
          <Button asChild>
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
