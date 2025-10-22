import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const { colors, typography, spacing } = theme;

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.secondary,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background.tertiary,
  },
  errorIcon: {
    fontSize: typography.fontSize.xxxl,
    opacity: 0.6,
    marginBottom: spacing.xs,
  },
  errorText: {
    fontSize: typography.fontSize.xs,
    color: colors.text.tertiary,
  },
});

