import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import WelcomeScreen from './src/screens/WelcomeScreen';
import GuestLoginScreen from './src/screens/GuestLoginScreen';
import GuestDashboardScreen from './src/screens/GuestDashboardScreen';
import StaffLoginScreen from './src/screens/StaffLoginScreen';
import StaffDashboardScreen from './src/screens/StaffDashboardScreen';
import RoomServicesScreen from './src/screens/RoomServicesScreen';
import RestaurantScreen from './src/screens/RestaurantScreen';
import EventsScreen from './src/screens/EventsScreen';
import SpaScreen from './src/screens/SpaScreen';
import HotelStatusScreen from './src/screens/HotelStatusScreen';
import ComplaintsScreen from './src/screens/ComplaintsScreen';
import EmergencyScreen from './src/screens/EmergencyScreen';
import CustomerServiceScreen from './src/screens/CustomerServiceScreen';

export type RootStackParamList = {
  Welcome: undefined;
  GuestLogin: undefined;
  GuestDashboard: { roomCode: string };
  StaffLogin: undefined;
  StaffDashboard: undefined;
  RoomServices: undefined;
  Restaurant: undefined;
  Events: undefined;
  Spa: undefined;
  HotelStatus: undefined;
  Complaints: undefined;
  Emergency: undefined;
  CustomerService: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Welcome"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#0B0E14' },
          }}
        >
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="GuestLogin" component={GuestLoginScreen} />
          <Stack.Screen name="GuestDashboard" component={GuestDashboardScreen} />
          <Stack.Screen name="StaffLogin" component={StaffLoginScreen} />
          <Stack.Screen name="StaffDashboard" component={StaffDashboardScreen} />
          <Stack.Screen name="RoomServices" component={RoomServicesScreen} />
          <Stack.Screen name="Restaurant" component={RestaurantScreen} />
          <Stack.Screen name="Events" component={EventsScreen} />
          <Stack.Screen name="Spa" component={SpaScreen} />
          <Stack.Screen name="HotelStatus" component={HotelStatusScreen} />
          <Stack.Screen name="Complaints" component={ComplaintsScreen} />
          <Stack.Screen name="Emergency" component={EmergencyScreen} />
          <Stack.Screen name="CustomerService" component={CustomerServiceScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
