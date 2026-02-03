import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CourseDetails from '../screens/CourseDetails';
import CoursePlaying from '../screens/CoursePlaying';
import SubscriptionPlans from '../screens/SubscriptionPlans';
import Payment from '../screens/Payment';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Course Details" component={CourseDetails} />
      <Stack.Screen name="Course Playing" component={CoursePlaying} />
      <Stack.Screen name="Subscription Plans" component={SubscriptionPlans} />
      <Stack.Screen name="Payment" component={Payment} />
    </Stack.Navigator>
  );
}