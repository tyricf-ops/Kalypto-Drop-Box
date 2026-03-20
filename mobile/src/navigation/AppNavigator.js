import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { colors } from '../theme';

import LandingScreen from '../screens/LandingScreen';
import SurveyScreen from '../screens/SurveyScreen';
import DashboardScreen from '../screens/DashboardScreen';
import OfficialDetailScreen from '../screens/OfficialDetailScreen';
import AccountabilityScreen from '../screens/AccountabilityScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabIcon({ name, focused }) {
  const icons = {
    Dashboard: focused ? '◉' : '◎',
    Accountability: focused ? '▣' : '▢',
  };
  return (
    <Text style={{ fontSize: 16, color: focused ? colors.gold : colors.midGray }}>
      {icons[name]}
    </Text>
  );
}

function MainTabs({ route }) {
  const userProfile = route?.params?.userProfile;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.ink,
          borderTopColor: colors.gold,
          borderTopWidth: 1,
          paddingBottom: 4,
          height: 56,
        },
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: colors.midGray,
        tabBarLabelStyle: {
          fontSize: 10,
          fontFamily: 'DMSans_500Medium',
          letterSpacing: 0.5,
          textTransform: 'uppercase',
        },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        initialParams={{ userProfile }}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="Dashboard" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Accountability"
        component={AccountabilityScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="Accountability" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator({ userProfile, onProfileSet }) {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.paper },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="Landing"
          component={LandingScreen}
        />
        <Stack.Screen
          name="Survey"
          component={SurveyScreen}
          initialParams={{ onProfileSet }}
        />
        <Stack.Screen
          name="Main"
          component={MainTabs}
        />
        <Stack.Screen
          name="OfficialDetail"
          component={OfficialDetailScreen}
          options={{ animation: 'slide_from_right' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
