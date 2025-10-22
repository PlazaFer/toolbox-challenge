import { useState, useCallback, useRef, useEffect } from 'react';
import { View, Modal, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import Video from 'react-native-video';
import { strings } from '../../locales';
import { theme } from '../../theme';
import { styles } from './styles';

export const VideoPlayer = ({ visible, item, onClose }) => {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (visible) {
      setLoading(true);
      setError(false);
      setPaused(false);
    }
  }, [visible]);

  const handleLoad = useCallback(() => {
    setLoading(false);
  }, []);

  const handleError = useCallback(() => {
    setLoading(false);
    setError(true);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setPaused(prev => !prev);
  }, []);

  const handleClose = useCallback(() => {
    setPaused(true);
    onClose?.();
  }, [onClose]);

  const hasVideo = item?.videoUrl;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title} numberOfLines={2}>
              {item?.title || 'Video'}
            </Text>
            <TouchableOpacity 
              style={styles.closeButton} 
              onPress={handleClose}
            >
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          {!hasVideo ? (
            <View style={styles.noVideoContainer}>
              <Text style={styles.noVideoIcon}>📹</Text>
              <Text style={styles.noVideoText}>{strings.video.notAvailable}</Text>
            </View>
          ) : error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorIcon}>⚠️</Text>
              <Text style={styles.errorText}>{strings.video.errorLoading}</Text>
            </View>
          ) : (
            <View style={styles.videoWrapper}>
              <Video
                ref={videoRef}
                source={{ uri: item.videoUrl }}
                style={styles.video}
                paused={paused}
                onLoad={handleLoad}
                onError={handleError}
                resizeMode="contain"
                controls={false}
              />
              
              {loading && (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
              )}

              {!loading && (
                <TouchableOpacity 
                  style={styles.playOverlay}
                  onPress={handleTogglePlay}
                  activeOpacity={1}
                >
                  {paused && (
                    <View style={styles.playButton}>
                      <Text style={styles.playIcon}>▶️</Text>
                    </View>
                  )}
                </TouchableOpacity>
              )}
            </View>
          )}

          {item?.description && (
            <View style={styles.descriptionContainer}>
              <Text style={styles.description} numberOfLines={3}>
                {item.description}
              </Text>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

