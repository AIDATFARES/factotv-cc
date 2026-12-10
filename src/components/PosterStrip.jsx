import Image from 'next/image';

const order = ['07', '14', '03', '11', '01', '16', '09', '05', '13', '02', '17', '08', '04', '15', '10', '06', '12'];

/** One slow row of small movie and series posters drifting sideways. Pauses on hover. */
export default function PosterStrip() {
  const list = [...order, ...order];
  return (
    <div className="reel" role="group" aria-label="A few of the movie and series posters in the VOD library">
      <ul className="reel__track">
        {list.map((n, i) => (
          <li key={`${n}-${i}`} aria-hidden={i >= order.length ? 'true' : undefined}>
            <Image src={`/images/posters/fc-poster-${n}.webp`} alt="" width={320} height={480} sizes="130px" loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}
