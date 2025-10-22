import { StyleSheet, Dimensions } from 'react-native';
import { theme } from '../../theme';

const { width } = Dimensions.get('window');
const { colors, spacing, typography, borderRadius } = theme;

export const THUMB_WIDTH = width * 0.6;
export const THUMB_HEIGHT = THUMB_WIDTH * 0.6;

export const POSTER_WIDTH = width * 0.35;
export const POSTER_HEIGHT = POSTER_WIDTH * 1.5;

export const styles = StyleSheet.create({
  carouselSection: {
    marginBottom: spacing.xxxl,
  },
  carouselTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  listContent: {
    paddingLeft: spacing.xl,
  },
  thumbCard: {
    width: THUMB_WIDTH,
    marginRight: spacing.xl,
  },
  posterCard: {
    width: POSTER_WIDTH,
    marginRight: spacing.xl,
  },
  imageContainer: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  thumbImage: {
    width: THUMB_WIDTH,
    height: THUMB_HEIGHT,
  },
  posterImage: {
    width: POSTER_WIDTH,
    height: POSTER_HEIGHT,
  },
  itemTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  itemDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    numberOfLines: 2,
  },
});

