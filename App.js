/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  StatusBar,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Freshpaint from '@freshpaint/freshpaint-react-native';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator.js';

// Inicializar tracking de navegación
const FreshpaintNavigationContainer = Freshpaint.withReactNavigationAutotrack(NavigationContainer);

// Manejadores de error para desarrollo
if (__DEV__) {
  ErrorUtils.setGlobalHandler((error, isFatal) => {
    console.error("JS Error:", { error, isFatal, stack: error.stack });
  });
}

// Componente ErrorBoundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Error:', { error, errorInfo });
    // Aquí podrías enviar el error a Freshpaint
    Freshpaint.track('App Error', {
      error: error.message,
      errorInfo: JSON.stringify(errorInfo),
    });
  }

  render() {
    if (this.state.error) {
      return (
        <View style={styles.errorView}>
          <Text style={styles.errorTitle}>Error en la aplicación</Text>
          <Text style={styles.errorMessage}>
            {this.state.error.message}
          </Text>
          {__DEV__ && this.state.error?.stack && (
            <Text style={styles.errorStack}>{this.state.error.stack}</Text>
          )}
        </View>
      );
    }

    return this.props.children;
  }
}

function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Configuración inicial
    const setupApp = async () => {
      try {
        // Inicializar Freshpaint con la configuración
        Freshpaint.init("cd9d9c79-642f-471f-ab76-7804593ca3c2", {
          // Tracking automático de eventos del ciclo de vida
          trackAppLifecycleEvents: true,
          
          // Tracking automático de vistas de pantalla
          trackScreenViews: true,
          
          // Tracking de eventos de navegación
          trackNavigationEvents: true,
          
          // Tracking de deep links
          trackDeepLinks: true,
          
          // Configuración adicional
          flushInterval: 30000, // Intervalo de envío de eventos (30 segundos)
          flushQueueSize: 20, // Tamaño de la cola antes de enviar
          
          // Propiedades globales que se enviarán con cada evento
          globalProperties: {
            appVersion: '1.0.0',
            platform: 'react-native',
          }
        });

        // Configurar propiedades de usuario por defecto
        Freshpaint.identify(null, {
          firstLaunchDate: new Date().toISOString(),
        });
        
        // Trackear el inicio de la app
        Freshpaint.track('App Started', {
          timestamp: new Date().toISOString(),
          version: '1.0.0',
        });

        setIsReady(true);
      } catch (error) {
        console.error('Error en la inicialización:', error);
      }
    };

    setupApp();
  }, []);

  if (!isReady) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <StatusBar barStyle="dark-content" />
        <SafeAreaView style={styles.container}>
          <FreshpaintNavigationContainer>
            <AppNavigator />
          </FreshpaintNavigationContainer>
        </SafeAreaView>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  errorView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff0000',
    marginBottom: 10,
  },
  errorMessage: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  errorStack: {
    fontSize: 12,
    color: '#666',
    marginTop: 10,
    padding: 10,
    backgroundColor: '#f5f5f5',
  },
});

export default App;
