const files = import.meta.glob('../assets/img/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** An image from src/assets/img, by file name. */
export default function Img({ name, alt, ...props }) {
  return <img src={files[`../assets/img/${name}`]} alt={alt} {...props} />;
}
