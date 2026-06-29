export function menuImgSrc(img: string): string {
  if (img.startsWith("http")) return img;
  return `${import.meta.env.BASE_URL}${img}`;
}
