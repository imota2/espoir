import { imageDescription, imagePosition, imageSrc, type ImageKey } from '../content/imagery';
import { useI18n } from '../i18n';

interface Props {
  image: ImageKey;
  alt?: string;
  className?: string;
  eager?: boolean;
  caption?: string;
  sizes?: string;
}

export default function ImageFrame({ image, alt, className = '', eager = false, caption, sizes = '100vw' }: Props) {
  const { locale } = useI18n();
  return (
    <figure className={`figure ${className}`}>
      <img
        src={imageSrc(image, 1400)}
        srcSet={`${imageSrc(image, 700)} 700w, ${imageSrc(image, 1400)} 1400w, ${imageSrc(image, 2000)} 2000w`}
        sizes={sizes}
        style={{ objectPosition: imagePosition(image) }}
        alt={alt ?? imageDescription(image, locale)}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
