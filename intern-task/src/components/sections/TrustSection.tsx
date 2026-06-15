import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import { trustItems } from "@/data/trust";
import { Button } from "@/components/ui/button";

export default function TrustSection() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>
        <SectionHeader
          center
          label="Trust & Recognition"
          title="Built on Transparency and Compassion"
          description="Our commitment to accountability and community impact is reflected through our certifications and partnerships."
        />

        <div className="mt-16 grid grid-cols-4 gap-6">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>

                <h3 className="mt-6 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-4 gap-6">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-blue-600">1000+</h3>
            <p className="mt-2 text-slate-500">Volunteers</p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl font-bold text-blue-600">2L+</h3>
            <p className="mt-2 text-slate-500">Lives Impacted</p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl font-bold text-blue-600">500+</h3>
            <p className="mt-2 text-slate-500">Campaigns</p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl font-bold text-blue-600">20+</h3>
            <p className="mt-2 text-slate-500">Cities</p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Button>Learn More About Us</Button>
        </div>
      </Container>
    </section>
  );
}
