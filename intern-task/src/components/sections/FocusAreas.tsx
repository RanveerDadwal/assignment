import Container from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { focusAreas } from "@/data/focusAreas";

export default function FocusAreas() {
  return (
    <section className="py-24 bg-slate-50">
      <Container>
        <div className="grid grid-cols-12 gap-8">
          {/* Left Side */}

          <div className="col-span-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              What We Do
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              Our Focus Areas
            </h2>

            <p className="mt-4 text-slate-500 leading-relaxed">
              We work in multiple domains to create a holistic impact in the
              lives of those who need it the most.
            </p>

            <Button className="mt-8">
              Explore Our Work
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Cards */}

          <div className="col-span-9 grid grid-cols-4 gap-5">
            {focusAreas.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="
                    rounded-3xl
                    bg-white
                    p-6
                    shadow-sm
                    transition-all
                    duration-300
                    hover:-translate-y-2
                    hover:shadow-xl
                  "
                >
                  <div className="mb-5 inline-flex rounded-2xl bg-blue-50 p-4">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <button className="mt-6 text-sm font-semibold text-blue-600">
                    Learn more →
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
