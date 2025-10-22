import { memo } from 'react';
import { CarouselThumb } from './CarouselThumb';
import { CarouselPoster } from './CarouselPoster';

export const Carousel = memo(({ carousel, onItemPress }) => {
  const { title, type, items } = carousel;

  if (type === 'thumb') {
    return <CarouselThumb title={title} items={items} onItemPress={onItemPress} />;
  }

  if (type === 'poster') {
    return <CarouselPoster title={title} items={items} onItemPress={onItemPress} />;
  }

  return null;
});

