import { useState, useCallback, useMemo } from 'react';
import { Image, View, ActivityIndicator, Text } from 'react-native';
import { theme } from '../../theme';
import { styles } from './styles';

const getImageDimensions = (originalUri) => {
  if (originalUri?.includes('640/480')) {
    return { width: 640, height: 480 };
  }
  if (originalUri?.includes('320/480')) {
    return { width: 320, height: 480 };
  }
  return { width: 400, height: 300 };
};

export const ImageLazy = ({ uri, style, aspectRatio = 1 }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const dimensions = useMemo(() => getImageDimensions(uri), [uri]);
  
  const imageUri = useMemo(() => {
    const random = Math.floor(Math.random() * 1000);
    return `https://picsum.photos/seed/${random}/${dimensions.width}/${dimensions.height}`;
  }, [dimensions]);

  const handleLoadStart = useCallback(() => {
    setLoading(true);
    setError(false);
  }, []);

  const handleLoadEnd = useCallback(() => {
    setLoading(false);
  }, []);

  const handleError = useCallback(() => {
    setLoading(false);
    setError(true);
  }, []);

  if (error) {
    return (
      <View style={[styles.container, style, { aspectRatio }]}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>🎬</Text>
          <Text style={styles.errorText}>Movie</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, style, { aspectRatio }]}>
      <Image
        source={{ uri: imageUri }}
        style={styles.image}
        onLoadStart={handleLoadStart}
        onLoadEnd={handleLoadEnd}
        onError={handleError}
        resizeMode="cover"
      />
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
        </View>
      )}
    </View>
  );
};

