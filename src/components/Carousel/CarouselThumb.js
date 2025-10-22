import { memo, useCallback, useMemo } from 'react';
import { View, Text, FlatList } from 'react-native';
import { CarouselItem } from './CarouselItem';
import { styles, THUMB_WIDTH, THUMB_HEIGHT } from './styles';

export const CarouselThumb = memo(({ title, items, onItemPress }) => {
  const keyExtractor = useCallback((item, index) => `thumb-${index}`, []);

  const imageStyle = useMemo(() => ({
    container: styles.imageContainer,
    image: styles.thumbImage,
    title: styles.itemTitle,
    aspectRatio: THUMB_WIDTH / THUMB_HEIGHT,
  }), []);

  const renderItem = useCallback(({ item }) => (
    <CarouselItem
      item={item}
      imageStyle={imageStyle}
      cardStyle={styles.thumbCard}
      onPress={onItemPress}
    />
  ), [imageStyle, onItemPress]);

  const getItemLayout = useCallback((_, index) => ({
    length: THUMB_WIDTH + 20,
    offset: (THUMB_WIDTH + 20) * index,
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

