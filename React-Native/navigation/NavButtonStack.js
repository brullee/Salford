import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/Home';
import MyCourses from '../screens/MyCourses';
import Profile from '../screens/Profile';

const Nav = createBottomTabNavigator();

export default function NavStack() {
  return (
    <Nav.Navigator screenOptions={{ headerShown: false }}>
      <Nav.Screen name="Home" component={Home} />
      <Nav.Screen name="My Courses" component={MyCourses} />
      <Nav.Screen name="Profile" component={Profile} />
    </Nav.Navigator>
  );
}
