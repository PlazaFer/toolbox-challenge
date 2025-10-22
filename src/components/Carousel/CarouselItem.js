import { memo, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ImageLazy } from '../ImageLazy';

export const CarouselItem = memo(({ item, imageStyle, cardStyle, onPress }) => {
  const handlePress = useCallback(() => {
    onPress?.(item);
  }, [item, onPress]);

  return (
    <TouchableOpacity 
      style={cardStyle} 
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <View style={imageStyle.container}>
        <ImageLazy
          uri={item.imageUrl}
          style={imageStyle.image}
          aspectRatio={imageStyle.aspectRatio}
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.gradient}
        />
        <View style={styles.titleContainer}>
          <Text style={imageStyle.title} numberOfLines={2}>
            {item.title}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '40%',
  },
  titleContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 12,
    paddingBottom: 12,
    justifyContent: 'flex-end',
  },
});

