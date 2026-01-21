import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { ErrorBoundary } from './src/platform/errors/ErrorBoundry';

export default function App() {
  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <RootNavigator/>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
