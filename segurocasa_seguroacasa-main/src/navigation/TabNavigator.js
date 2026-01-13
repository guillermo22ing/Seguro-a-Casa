import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import MapsScreen from '../screens/maps/MapsScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
return (
    <Tab.Navigator
            screenOptions={({ route }) => ({
            tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Home') {
            iconName = 'home';
}           else if (route.name === 'Maps') {
            iconName = 'map';
}           else if (route.name === 'Profile') {
            iconName = 'person';
}           
return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#16A34A',
        tabBarInactiveTintColor: 'gray',
})}
    >
        <Tab.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Tab.Screen name="Maps" component={MapsScreen} options={{ headerShown: false }}/>
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
);
};

export default TabNavigator;




