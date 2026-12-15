// Allow only public image files under the WordPress uploads directory.
export function uploadPath(parts: string[]) {
  if (
    !parts.length ||
    parts.some(
      (part) =>
        !part || part === "." || part === ".." || /[\\/\x00-\x1f]/.test(part),
    )
  )
    return null;
  if (!/\.(?:jpe?g|png|webp|avif|gif)$/i.test(parts[parts.length - 1]))
    return null;
  return parts.map(encodeURIComponent).join("/");
}

export function storefrontImage(src: string) {
  try {
    const url = new URL(src);
    if (url.protocol !== "https:" || url.username || url.password || url.port)
      return "";
    if (
      url.hostname === "s.alicdn.com" ||
      url.hostname === "images.unsplash.com"
    )
      return src;
    const prefix = "/wp-content/uploads/";
    if (url.hostname !== "cms.corebed.com" || !url.pathname.startsWith(prefix))
      return "";
    const path = uploadPath(
      url.pathname.slice(prefix.length).split("/").map(decodeURIComponent),
    );
    return path ? "/media/" + path : "";
  } catch {
    return "";
  }
}
