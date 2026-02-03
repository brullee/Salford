import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from '../screens/auth/Login'
import Signup from '../screens/auth/Signup'


const Stack = createNativeStackNavigator();

export default function AuthStack({ onLogin }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false , animation: 'none',}}>
      <Stack.Screen name="Login">
        {props => <Login {...props} onLogin={onLogin} />}
      </Stack.Screen>
      <Stack.Screen name="Signup" component={Signup} />
    </Stack.Navigator>
  );
}