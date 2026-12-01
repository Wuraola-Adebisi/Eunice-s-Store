import Script from "next/script";

const instagramPosts = [
  { id: "DfZxHhqDutf", url: "https://www.instagram.com/p/DfZxHhqDutf/?img_index=1", label: "Instagram post one" },
  { id: "DfAD8-7uDTa", url: "https://www.instagram.com/p/DfAD8-7uDTa/", label: "Instagram post two" },
  { id: "DczCyLCjpWI", url: "https://www.instagram.com/p/DczCyLCjpWI/?img_index=1", label: "Instagram post three" },
  { id: "DcL4134l97B", url: "https://www.instagram.com/p/DcL4134l97B/?img_index=1", label: "Instagram post four" },
];

export default function SocialFeed() {
  return (
    <section className="social-section" aria-labelledby="social-heading">
      <div className="social-heading">
        <div>
          <span className="eyebrow">A little more from us</span>
          <h2 id="social-heading">Come see what we’re sharing.</h2>
        </div>
        <p>Find the latest pieces, little moments and ideas from our social pages.</p>
      </div>

      <div className="social-posts">
        {instagramPosts.map((post) => (
          <article className="social-post" key={post.id}>
            <div className="social-embed">
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={post.url}
                data-instgrm-version="14"
                aria-label={post.label}
              >
                <a href={post.url} target="_blank" rel="noopener noreferrer">
                  View this post on Instagram
                </a>
              </blockquote>
            </div>
            <a href={post.url} target="_blank" rel="noopener noreferrer">
              View on Instagram <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>

      <div className="social-follow">
        <span>More from Eunice’s Store</span>
        <a href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
        <a href="https://www.tiktok.com/@_inmyfiles" target="_blank" rel="noopener noreferrer">TikTok ↗</a>
      </div>
      <Script src="https://www.instagram.com/embed.js" strategy="afterInteractive" />
    </section>
  );
}
