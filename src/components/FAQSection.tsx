import { ArrowUpRight, Plus } from "lucide-react";
import { faqData } from "@/data/faq";

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export function FAQSection() {
  return (
    <section id="faq" className="shell section-pad faq" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <h2 className="section-title" id="faq-title">
        常见问题
      </h2>
      <div className="faq-list">
        {faqData.map(({ question, answer, link }) => (
          <details key={question} name="faq">
            <summary className="flex items-center justify-between gap-5">
              {question}
              <Plus size={20} />
            </summary>
            <p>
              {answer}
              {link && (
                <a className="faq-link" href={link.href}>
                  {link.label}
                  <ArrowUpRight size={15} />
                </a>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
