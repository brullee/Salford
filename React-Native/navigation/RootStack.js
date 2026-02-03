import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';

import Splash from '../screens/Splash'
import AuthStack from './AuthStack';
import NavStack from './NavButtonStack'

const Root = createNativeStackNavigator();

export default function RootStack() {
  const [isBooting, setIsBooting] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const boot = async () => {
      // Later: read AsyncStorage token, first-boot flag, etc.
      await new Promise(res => setTimeout(res, 1200)); // temporary
      setIsBooting(false);
    };

    boot();
  }, []);

  if (isBooting) return <Splash />;

  return (
    <Root.Navigator screenOptions={{ headerShown: false }}>
      {!isLoggedIn ? (
        <Root.Screen name="Auth">
          {() => <AuthStack onLogin={() => setIsLoggedIn(true)} />}
        </Root.Screen>
      ) : (
        <Root.Screen name="NavStack" component={NavStack} />
      )}
    </Root.Navigator>
  );
}
