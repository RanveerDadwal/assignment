import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeader
          center
          label="Testimonials"
          title="Voices of Change"
          description="Hear from the people whose lives have been touched by our initiatives."
        />

        <div className="mt-16 grid grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 text-amber-400 text-2xl">★★★★★</div>

              <p className="leading-8 text-slate-600">"{item.quote}"</p>

              <div className="mt-8">
                <h3 className="font-semibold text-slate-900">{item.name}</h3>

                <p className="text-sm text-slate-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
