import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

/**
 * Error boundaries MUST be class components.
 * Interview: "Hooks can't implement componentDidCatch or getDerivedStateFromError."
 */

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
};

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  /**
   * Called when a child throws during render.
   * Interview: "This is where we update state to show fallback UI."
   */
  static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  /**
   * Called after an error is thrown.
   * Interview: "This is where we'd report to Sentry / DataDog / New Relic."
   */
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary caught error', {
      message: error.message,
      stack: error.stack,
      componentStack: info.componentStack,
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Something went wrong</Text>
          <Text style={styles.body}>
            The app hit an unexpected error. You can try again.
          </Text>

          <Pressable
            style={styles.button}
            onPress={() => {
              /**
               * Resetting state allows the subtree to re-render.
               * Interview: "This gives users a recovery path without killing the app."
               */
              this.setState({ hasError: false });
            }}
          >
            <Text style={styles.buttonText}>Try again</Text>
          </Pressable>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    backgroundColor: '#f9fafb',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },
  body: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 16,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#111827',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '800',
  },
});
