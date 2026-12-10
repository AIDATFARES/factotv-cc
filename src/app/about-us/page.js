import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Facto TV: About Us and the IPTV Team Behind Facto TV';
const description =
  'Facto TV is an IPTV service for viewers in the USA, Canada & Europe: who we are, how it works, what you get, with 50,000+ channels, 4K and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, install guides and [policies](/terms-of-service/) are all public, so you decide with the facts in front of you.' },
  { icon: 'devices', title: 'Gear you already own', text: 'Facto TV runs on [devices you have at home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'Guides that stay on topic', text: 'Each [install guide](/installation/) covers a single device, so you read only the steps that apply to you.' },
  { icon: 'chat', title: 'Real people replying', text: 'Your message goes to a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Facto TV"
        lead="Facto TV is a [4K IPTV service](/features/) for people who want live TV, sport and movies when it suits them, with no cable contract, no dish and no technical background required."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/hero-friends-couch.webp" alt="A group of friends sharing a sofa and a pizza in front of the TV, the kind of evening Facto TV IPTV is made for" width={2600} height={1733} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What Facto TV does</h2>
            <p>
              We bring live channels and an on-demand library to you over your home internet, in up to 4K. You install a player on a <Link href="/devices/">device you already own</Link>, type in the login we send, and the whole line-up appears sorted by type and country.
            </p>
            <h2>Why we built it this way</h2>
            <p>
              Few homes watch on just one screen any more. The match is on in the lounge, someone follows a series on a tablet and the news plays on a phone. Facto TV is designed around that, with <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Facto TV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="How we run things" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Aimed at the USA, Canada and Europe</h2>
          <p>
            Facto TV serves viewers in the USA, Canada and Europe, with national and local channels from those regions plus packages from the rest of the world. Hunting for something specific? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>For people who resell</h2>
          <p>
            Independent sellers can offer Facto TV to their own customers through the <Link href="/reseller/">reseller program</Link>, using a personal panel and credit packs they price as they wish.
          </p>
          <h2>Rights holders and copyright</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer to talk to the Facto TV team?" text="Message us on WhatsApp before you buy. Many answers already sit in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
