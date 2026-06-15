import Container from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { campaigns } from "@/data/campaigns";
import Image from "next/image";

export default function FeaturedCampaigns() {
  return (
    <section className="py-24">
      <Container>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Featured Campaigns
            </p>

            <h2 className="mt-3 text-4xl font-bold">Be a Part of the Change</h2>
          </div>

          <button className="font-medium text-blue-600">
            View all campaigns →
          </button>
        </div>

        <div className="mt-12 grid grid-cols-4 gap-6">
          {campaigns.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border bg-white p-5 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image Placeholder */}

              <div className="relative mb-5 h-44 overflow-hidden rounded-2xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="
      object-cover
      transition-transform
      duration-500
      hover:scale-110
    "
                />
              </div>

              <h3 className="text-xl font-semibold">{item.title}</h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {item.description}
              </p>

              <p className="mt-5 text-sm font-medium">
                {item.raised} raised of {item.goal}
              </p>

              <div className="mt-3 h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-blue-600"
                  style={{
                    width: `${item.progress}%`,
                  }}
                />
              </div>

              <Button className="mt-6 w-full">Donate Now</Button>
            </div>
          ))}

          {/* Side CTA */}

          <div className="rounded-3xl bg-blue-600 p-8 text-white">
            <h3 className="text-3xl font-bold">
              Small Contributions, Big Impact
            </h3>

            <p className="mt-5 text-blue-100">
              Your support can bring smiles and change lives.
            </p>

            <Button className="mt-8 bg-white text-blue-600 hover:bg-slate-100">
              Donate Now
            </Button>

            <div className="relative mt-10 h-48">
              <Image
                src="/images/campaigns/illustration.jpg"
                alt="Support our mission"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
