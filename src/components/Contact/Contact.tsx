import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="bg-gradient-to-b from-black to-slate-950 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-sky-400">Start a conversation</span>
          <h2 className="mt-4 text-5xl font-black text-white md:text-6xl">
            Your next move starts <span className="text-sky-400">here.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Tell us about your equipment, preferred lanes and dispatch needs. Our team can discuss whether SlateLane is the right fit for your operation.
          </p>
        </div>
        <div className="grid gap-12 lg:grid-cols-2">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
