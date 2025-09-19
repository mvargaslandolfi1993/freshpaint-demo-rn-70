/**
 * @format
 */

// Importaciones necesarias para React Navigation
import 'react-native-gesture-handler';
import { enableScreens } from 'react-native-screens';

// Habilitar las pantallas nativas para mejor rendimiento
enableScreens();

// Importaciones existentes
import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);
