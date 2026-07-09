import siteData from "../content/site.json";

interface Block {
  id: string;
  type: string;
  content: Record<string, unknown>;
}

interface SiteData {
  businessName: string;
  blocks: Block[];
}

export default function Home() {
  const data = siteData as SiteData;

  if (!data.blocks || data.blocks.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-400">No content configured yet.</p>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      {data.blocks.map((block) => {
        switch (block.type) {
          case "hero":
            return <HeroBlock key={block.id} content={block.content as HeroContent} />;
          case "services":
            return <ServicesBlock key={block.id} content={block.content as ServicesContent} />;
          case "about":
            return <AboutBlock key={block.id} content={block.content as AboutContent} />;
          case "benefits":
            return <BenefitsBlock key={block.id} content={block.content as BenefitsContent} />;
          case "contact":
            return <ContactBlock key={block.id} content={block.content as ContactContent} />;
          default:
            return null;
        }
      })}
    </main>
  );
}

/* ── Block Content Types ── */

interface HeroContent {
  headline?: string;
  subheadline?: string;
  cta?: string;
}

interface ServicesContent {
  items?: { title: string; description: string }[];
}

interface AboutContent {
  title?: string;
  description?: string;
}

interface BenefitsContent {
  items?: string[];
}

interface ContactContent {
  phone?: string;
  whatsappMessage?: string;
}

/* ── Block Components ── */

function HeroBlock({ content }: { content: HeroContent }) {
  return (
    <section className="py-20 text-center">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{content.headline}</h1>
      {content.subheadline && (
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">{content.subheadline}</p>
      )}
      {content.cta && (
        <a
          href="#contact"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          {content.cta}
        </a>
      )}
    </section>
  );
}

function ServicesBlock({ content }: { content: ServicesContent }) {
  if (!content.items?.length) return null;
  return (
    <section className="py-16">
      <h2 className="mb-8 text-center text-3xl font-bold">Our Services</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {content.items.map((item) => (
          <div key={item.title} className="rounded-xl border p-6">
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-gray-500">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutBlock({ content }: { content: AboutContent }) {
  if (!content.title && !content.description) return null;
  return (
    <section className="py-16">
      <h2 className="mb-4 text-3xl font-bold">{content.title}</h2>
      {content.description && (
        <p className="max-w-3xl text-lg leading-relaxed text-gray-600">{content.description}</p>
      )}
    </section>
  );
}

function BenefitsBlock({ content }: { content: BenefitsContent }) {
  if (!content.items?.length) return null;
  return (
    <section className="py-16">
      <h2 className="mb-8 text-center text-3xl font-bold">Why Choose Us</h2>
      <ul className="mx-auto max-w-2xl space-y-4">
        {content.items.map((item) => (
          <li key={item} className="flex items-start gap-3 rounded-lg bg-gray-50 p-4">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
              &#10003;
            </span>
            <span className="text-gray-700">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ContactBlock({ content }: { content: ContactContent }) {
  if (!content.phone) return null;
  const waMessage = content.whatsappMessage || "Hi, I'm interested in your services.";
  const waUrl = `https://wa.me/${content.phone.replace(/\D/g, "")}?text=${encodeURIComponent(waMessage)}`;
  return (
    <section id="contact" className="py-16 text-center">
      <h2 className="mb-4 text-3xl font-bold">Get in Touch</h2>
      {content.whatsappMessage && (
        <p className="mb-6 text-lg text-gray-500">{content.whatsappMessage}</p>
      )}
      <a
        href={waUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-8 py-3 font-medium text-white transition hover:bg-green-700"
      >
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Chat on WhatsApp
      </a>
    </section>
  );
}
