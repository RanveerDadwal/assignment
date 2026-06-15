import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { getInvolved } from "@/data/getInvolved";

export default function GetInvolved() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeader
          center
          label="Get Involved"
          title="Every Helping Hand Matters"
          description="Whether you volunteer, donate or partner with us, your support creates meaningful change."
        />

        <div className="mt-16 grid grid-cols-3 gap-6">
          {getInvolved.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border bg-white p-8 text-center shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>

                <h3 className="mt-6 text-2xl font-semibold">{item.title}</h3>

                <p className="mt-4 text-slate-500 leading-7">
                  {item.description}
                </p>

                <Button className="mt-8">{item.button}</Button>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
