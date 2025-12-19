/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// Initialize Firebase with modular SDK
import { getApps, initializeApp } from '@react-native-firebase/app';

// Initialize Firebase if not already initialized
if (getApps().length === 0) {
  initializeApp();
}

AppRegistry.registerComponent(appName, () => App);
