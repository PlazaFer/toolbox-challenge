import { memo, useCallback, useMemo } from 'react';
import { View, Text, FlatList } from 'react-native';
import { CarouselItem } from './CarouselItem';
import { styles, POSTER_WIDTH, POSTER_HEIGHT } from './styles';

export const CarouselPoster = memo(({ title, items, onItemPress }) => {
  const keyExtractor = useCallback((item, index) => `poster-${index}`, []);

  const imageStyle = useMemo(() => ({
    container: styles.imageContainer,
    image: styles.posterImage,
    title: styles.itemTitle,
    aspectRatio: POSTER_WIDTH / POSTER_HEIGHT,
  }), []);

  const renderItem = useCallback(({ item }) => (
    <CarouselItem
      item={item}
      imageStyle={imageStyle}
      cardStyle={styles.posterCard}
      onPress={onItemPress}
    />
  ), [imageStyle, onItemPress]);

  const getItemLayout = useCallback((_, index) => ({
    length: POSTER_WIDTH + 20,
    offset: (POSTER_WIDTH + 20) * index,
    index,
  }), []);

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <View style={styles.carouselSection}>
      <Text style={styles.carouselTitle}>{title}</Text>
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        getItemLayout={getItemLayout}
        initialNumToRender={3}
        maxToRenderPerBatch={5}
        windowSize={5}
        removeClippedSubviews
      />
    </View>
  );
});

