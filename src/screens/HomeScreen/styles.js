import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const { colors, spacing, typography, borderRadius } = theme;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    paddingTop: spacing.massive + spacing.lg,
    paddingBottom: spacing.xl,
    alignItems: 'center',
  },
  title: {
    fontSize: typography.fontSize.massive,
    color: colors.text.primary,
    fontWeight: typography.fontWeight.bold,
  },
  footer: {
    paddingBottom: spacing.huge,
    alignItems: 'center',
  },
  logoutButton: {
    backgroundColor: colors.error,
    paddingHorizontal: spacing.huge,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: colors.text.tertiary,
    marginTop: spacing.lg,
    fontSize: typography.fontSize.lg,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  errorText: {
    color: colors.error,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.md,
  },
  errorDetail: {
    color: colors.text.tertiary,
    fontSize: typography.fontSize.md,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: colors.text.tertiary,
    fontSize: typography.fontSize.lg,
  },
});

