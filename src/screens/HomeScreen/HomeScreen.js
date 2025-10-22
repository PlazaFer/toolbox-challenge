import { useEffect, useCallback, useState } from 'react';
import { Text, View, TouchableOpacity, ActivityIndicator, ScrollView, RefreshControl } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useAuth, useCarousels } from '../../hooks';
import { Carousel } from '../../components/Carousel';
import { VideoPlayer } from '../../components/VideoPlayer';
import { strings } from '../../locales';
import { theme } from '../../theme';
import { styles } from './styles';

export const HomeScreen = () => {
  const { logout, isAuthenticated } = useAuth();
  const { data: carousels, isLoading: carouselsLoading, error, refetch } = useCarousels();
  
  const [selectedItem, setSelectedItem] = useState(null);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [refreshing, setRefreshing] = useState(false);


  const handleItemPress = useCallback((item) => {
    setSelectedItem(item);
    setShowVideoPlayer(true);
  }, []);

  const handleCloseVideo = useCallback(() => {
    setShowVideoPlayer(false);
    setSelectedItem(null);
  }, []);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{strings.home.title}</Text>
      </View>

      {carouselsLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.loadingText}>{strings.home.loadingCarousels}</Text>
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{strings.home.errorLoading}</Text>
          <Text style={styles.errorDetail}>{error}</Text>
        </View>
      ) : carousels && carousels.length > 0 ? (
        <>
          <ScrollView 
            style={styles.content}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={handleRefresh}
                tintColor={theme.colors.primary}
                colors={[theme.colors.primary]}
              />
            }
          >
            {carousels.map((carousel, index) => (
              <Carousel
                key={index}
                carousel={carousel}
                onItemPress={handleItemPress}
              />
            ))}
          </ScrollView>

          <VideoPlayer
            visible={showVideoPlayer}
            item={selectedItem}
            onClose={handleCloseVideo}
          />
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>{strings.home.noCarousels}</Text>
        </View>
      )}

      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>{strings.common.logout}</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="light" />
    </View>
  );
};

