import Link from "next/link";
import Card from "@/components/ui/Card";

const sections = [
  { id: "about", title: "About Us", text: "TaskFlow boards, columns aur tasks ke zariye kaam ko tarteeb dene ki app hai. Ye ek portfolio project hai." },
  { id: "contact", title: "Contact", text: "Sawal ya feedback ke liye GitHub repository par issue kholein." },
  { id: "help", title: "Help Center", text: "1. Account banayein. 2. Dashboard par New Board dabayein. 3. Board mein task add karein. 4. Task ko pakar kar dusre column mein chhorein." },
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
