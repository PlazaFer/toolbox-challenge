import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const { colors, spacing, typography, borderRadius, shadows } = theme;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: '80%',
    alignItems: 'center',
  },
  title: {
    fontSize: typography.fontSize.massive,
    color: colors.text.primary,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.massive,
  },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: 50,
    paddingVertical: spacing.xl,
    borderRadius: borderRadius.lg,
    minWidth: 200,
    alignItems: 'center',
    ...shadows.medium,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
  },
  errorContainer: {
    marginTop: spacing.xl,
    padding: spacing.lg,
    backgroundColor: `${colors.error}1A`,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.error,
  },
  errorText: {
    color: colors.error,
    fontSize: typography.fontSize.md,
  },
});

