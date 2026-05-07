const images = import.meta.glob(
  '../assets/images/**/*.{png,jpg,jpeg,webp}',
  {
    eager: true,
    import: 'default',
  }
)

export const getImageURL = (image: string): string => {
  const path = `../assets/images/${image}`
  return images[path] as string
}