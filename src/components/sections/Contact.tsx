import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";

const CARD = "rounded-3xl border border-white/10 bg-[#0b0d18] p-8 md:p-10";

export default function Contact() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2" id="contact" aria-labelledby="contact-heading">
      <div className={`${CARD} space-y-6`}>
        <h2 id="contact-heading" className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Let&apos;s build
          <br />
          <span className="gradient-text">something great</span> together.
        </h2>
        <p className="text-white/60">
          I&apos;m currently accepting new projects and consulting opportunities. Reach out via the
          form or my social handles.
        </p>
        <ContactInfo />
      </div>
      <div className={CARD}>
        <ContactForm />
      </div>
    </section>
  );
}
