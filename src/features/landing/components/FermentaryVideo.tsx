const VALID_YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

export function FermentaryVideo({ youtubeId }: { youtubeId?: string }) {
  const valid =
    typeof youtubeId === "string" && VALID_YOUTUBE_ID.test(youtubeId);
  if (valid) {
    return (
      <figure className="phero-fig">
        <div className="video-embed">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
            title="The Fermentary: making data and AI useful in your business"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </figure>
    );
  }

  return (
    <figure className="phero-fig">
      <span className="vignette-frame">
        <img
          className="v-light"
          src="/assets/bakery/table-vignette-light.png"
          width={236}
          height={176}
          alt="A pixel illustration of a wooden table for two in the warm bakery room under a brass pendant lamp, with a laptop, two cups of coffee, a page of notes, a plate of sourdough and a plant."
          decoding="async"
        />
        <img
          className="v-dark"
          src="/assets/bakery/table-vignette-dark.png"
          width={236}
          height={176}
          alt=""
          decoding="async"
        />
      </span>
    </figure>
  );
}
