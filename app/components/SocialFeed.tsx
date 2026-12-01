const sourcePosts = [
  { id: "DfZxHhqDutf", url: "https://www.instagram.com/p/DfZxHhqDutf/?img_index=1" },
  { id: "DfAD8-7uDTa", url: "https://www.instagram.com/p/DfAD8-7uDTa/" },
  { id: "DczCyLCjpWI", url: "https://www.instagram.com/p/DczCyLCjpWI/?img_index=1" },
  { id: "DcL4134l97B", url: "https://www.instagram.com/p/DcL4134l97B/?img_index=1" },
];

// Repeat the supplied posts for the nine-card launch layout until newer links are available.
const instagramPosts = Array.from({ length: 9 }, (_, index) => ({
  ...sourcePosts[index % sourcePosts.length],
  key: `instagram-post-${index + 1}`,
}));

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

      <div className="social-posts" aria-label="Instagram posts">
        {instagramPosts.map((post, index) => (
          <article className="social-post" key={post.key}>
            <a
              className="social-post-image"
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View Instagram post ${index + 1}`}
            >
              <img
                src={`https://www.instagram.com/p/${post.id}/media/?size=l`}
                alt={`Eunice’s Store Instagram post ${index + 1}`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <span className="social-image-overlay" aria-hidden="true">↗</span>
            </a>
            <a className="social-post-link" href={post.url} target="_blank" rel="noopener noreferrer">
              View on Instagram <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>

      <div className="social-follow">
        <span>More from Eunice’s Store</span>
        <a className="social-follow-button" href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">
          Follow on Instagram <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
