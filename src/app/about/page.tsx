import Link from "next/link";
import Card from "@/components/ui/Card";

const sections = [
  { id: "about", title: "About Us", text: "TaskFlow helps you organise work with boards, columns and tasks. It is a portfolio project." },
  { id: "contact", title: "Contact", text: "For questions or feedback, open an issue on the GitHub repository." },
  { id: "help", title: "Help Center", text: "1. Create an account. 2. Click New Board. 3. Add tasks. 4. Drag a task by its handle to another column." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-2xl space-y-6">
        <Link href="/" className="text-sm text-blue-600 hover:underline">Back to Home</Link>
        {sections.map((s) => (
          <section key={s.id} id={s.id}>
            <Card>
              <h2 className="mb-2 text-xl font-semibold text-slate-900">{s.title}</h2>
              <p className="text-slate-600">{s.text}</p>
            </Card>
          </section>
        ))}
      </div>
    </main>
  );
}
