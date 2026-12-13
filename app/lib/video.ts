/** A still frame for a video, used as its poster and thumbnail. Cloudinary makes one from any video link; other hosts get none. */
export function videoPoster(url: string, width = 900): string | undefined {
  if (!/res\.cloudinary\.com\/.+\/video\/upload\//.test(url)) return undefined;
  return url.replace("/video/upload/", `/video/upload/so_1,w_${width},c_limit/`).replace(/\.(mp4|mov|webm|m4v)(\?.*)?$/i, ".jpg");
}

export type MediaItem = { kind: "image" | "video"; src: string };

/** Photos and videos in one list: the main photo first, then the first video so it is seen early, then the rest. */
export function mediaList(image: string, images: string[] = [], videos: string[] = []): MediaItem[] {
  const photos: MediaItem[] = [image, ...images].filter(Boolean).map((src) => ({ kind: "image", src }));
  const clips: MediaItem[] = videos.filter(Boolean).map((src) => ({ kind: "video", src }));
  if (!clips.length) return photos;
  return [photos[0], clips[0], ...photos.slice(1), ...clips.slice(1)].filter(Boolean);
}
