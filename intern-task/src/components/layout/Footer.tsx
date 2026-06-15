import Container from "@/components/shared/Container";

export default function Footer() {
  return (
    <footer className="bg-slate-900 py-16 text-white">
      <Container>
        <div className="grid grid-cols-4 gap-8">
          <div>
            <h2 className="text-3xl font-bold">NayePankh</h2>

            <p className="mt-4 text-slate-400">
              Giving wings to hope through education, healthcare and community
              initiatives.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Quick Links</h3>

            <ul className="mt-4 space-y-3 text-slate-400">
              <li>About</li>
              <li>Campaigns</li>
              <li>Volunteer</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Focus Areas</h3>

            <ul className="mt-4 space-y-3 text-slate-400">
              <li>Education</li>
              <li>Food</li>
              <li>Women Hygiene</li>
              <li>Animal Welfare</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Contact</h3>

            <ul className="mt-4 space-y-3 text-slate-400">
              <li>Lucknow, India</li>
              <li>contact@nayepankh.org</li>
              <li>+91 XXXXX XXXXX</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-slate-500">
          © 2025 NayePankh Foundation. All Rights Reserved.
        </div>
      </Container>
    </footer>
  );
}
