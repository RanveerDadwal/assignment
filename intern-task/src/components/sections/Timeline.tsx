import Container from "@/components/shared/Container";
import { timeline } from "@/data/timeline";

export default function Timeline() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Our Journey
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Small Steps.
            <br />
            Big Transformations.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-500">
            Every milestone represents countless lives touched and communities
            empowered.
          </p>
        </div>

        <div className="relative mt-20">
          {/* Line */}

          <div className="absolute left-0 top-5 h-[2px] w-full bg-slate-200" />

          <div className="grid grid-cols-4 gap-8">
            {timeline.map((item) => (
              <div key={item.year} className="relative">
                <div className="relative z-10 mb-8 h-10 w-10 rounded-full bg-blue-600" />

                <p className="text-blue-600 font-bold text-lg">{item.year}</p>

                <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>

                <p className="mt-3 text-slate-500 leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
