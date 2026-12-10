import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Facto TV – Best IPTV Provider with 50,000+ Live Channels';
const description =
  'Facto TV is the best IPTV subscription and a #1 pick for USA, Canada & Europe: 50,000+ live channels, 200,000+ VOD movies & series in 4K, free trial, 24/7 help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width lifestyle photo, dark green overlay, centred copy */}
      <section className="lu-hero" aria-labelledby="hero-title">
        <Image
          src="/images/hero-friends-couch.webp"
          alt="A group of friends sharing a sofa and a pizza while they watch TV together, the kind of evening a Facto TV IPTV subscription is built for"
          fill
          sizes="100vw"
          priority
          unoptimized
          className="lu-hero__img"
        />
        <div className="lu-hero__shade" aria-hidden="true" />
        <div className="container lu-hero__inner">
          <p className="mi-hero__pill">
            <b>4K</b> {homeFrom ? `IPTV plans from ${homeFrom}` : 'The Facto TV IPTV service'}
          </p>
          <h1 id="hero-title">
            Get Facto TV and put every game, movie and series on your TV tonight
          </h1>
          <p className="lead">
            Facto TV streams <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series to the <Link href="/devices/">TV, stick or phone you already own</Link>, in up to 4K and on servers that stay up 99.9% of the time. Every device has its own <Link href="/installation/">setup guide</Link>, and a free trial lets you test it first.
          </p>
          <div className="btn-row btn-row--center">
            <Link href="/pricing/" className="btn btn--primary btn--lg">
              Compare plans <Icon name="arrow" />
            </Link>
            {facts.freeTrial && (
              <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                Try it free
              </WhatsAppButton>
            )}
          </div>
        </div>
      </section>

      {/* Facts strip (the only section between hero and plans) */}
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

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans and prices" title="Three Facto TV plans, one full catalogue" id="plans-title">
            Each plan carries the whole [channel line-up](/channels/), the VOD library, 4K and Full HD, the EPG guide and [24/7 support](/support/). Choose 3, 6 or 12 months: the longer the term, the lower the monthly cost.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Movies & series poster strip */}
      <section className="section section--tight section--alt" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="Movies and series on demand" title="200,000+ titles waiting in the VOD library" id="vod-title">
            New releases and old favourites, grouped by genre and updated all the time. Browse a few covers below, then see what else is [on the channel list](/channels/).
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Three steps from checkout to the first channel" id="how-title">
            There is no installer visit, no dish and no box to rent. A [compatible device](/devices/) and a home internet line are enough.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Player screenshot showcase */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="The player, up close" title="What Facto TV looks like on screen" id="gallery-title">
            Genuine captures from a player app: live sport beside its schedule, networks and local stations, premium drama, movies and complete series. It all comes with one [Facto TV plan](/pricing/), and the [channels page](/channels/) explains how it is arranged.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Picture these channels on your own screen</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link> or ask us whether a channel you follow is in.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What is on" title="Live TV and on-demand, sorted so you find things quickly" id="cats-title">
            Sport, movies, news, family viewing and world TV each have their own corner, which keeps tonight’s match or the next episode a couple of clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Plays on the screens you have at home" id="devices-title">
            Facto TV IPTV runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, each with a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every supported device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="What people ask before they subscribe" id="faq-title">
              Brief answers to the usual questions. The [full FAQ](/faq/) and the [support centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Start an IPTV business on Facto TV</h2>
              <p className="lead">
                Buy credits in bulk, create client lines in your own panel and set your own prices. One credit covers one month of one connection, with packs from {packs[0].credits} credits at {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">See the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A panel of your own</strong> to create, renew and follow client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A WhatsApp line</strong> straight to the Facto TV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads to finish before you buy" id="blog-title">
            Practical articles by the Facto TV team. The rest live on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Make tonight’s match the first one on Facto TV"
        text="Pick a plan now, or [ask for a free trial](/free-trial/) and check the picture on your own TV before paying."
        primary={{ href: '/pricing/', label: 'View Facto TV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
