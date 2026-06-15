import Container from "@/components/shared/Container";
import { stats } from "@/data/stats";

export default function Stats() {
  return (
    <section className="-mt-10 relative z-20">
      <Container>
        <div className="grid grid-cols-5 gap-5">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="
                  rounded-2xl
                  bg-white
                  p-8
                  text-center
                  shadow-md
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:shadow-xl
                "
              >
                <Icon className="mx-auto mb-4 h-8 w-8 text-blue-600" />

                <h3 className="text-4xl font-bold text-slate-900">
                  {item.value}
                </h3>

                <p className="mt-2 text-slate-500">{item.label}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
