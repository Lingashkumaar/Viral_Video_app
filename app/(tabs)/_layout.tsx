import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { Home, Upload, BarChart2, User } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true, // Labels are visible in your UI
        tabBarStyle: {
          backgroundColor: '#020617', // Match the dark navy background
          borderTopColor: '#1e293b',  // Dark slate border
          height: 80,                 // Taller bar to fit the shapes
          paddingTop: 12,
          paddingBottom: 12,
        },
        tabBarActiveTintColor: '#8b5cf6', // Text becomes purple when active
        tabBarInactiveTintColor: '#64748b', // Text is slate gray when inactive
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            // IF FOCUSED: Show Purple Background + White Icon
            // IF NOT: Show Transparent Background + Gray Icon
            <View className={`items-center justify-center w-12 h-8 rounded-full ${focused ? 'bg-[#6366f1]' : 'bg-transparent'}`} style={{borderRadius:100}}>
              <Home size={20} color={focused ? 'white' : '#64748b'} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="upload"
        options={{
          title: 'Upload',
          tabBarIcon: ({ focused }) => (
            <View className={`items-center justify-center w-12 h-8 rounded-full ${focused ? 'bg-[#6366f1]' : 'bg-transparent'}`}>
              <Upload size={20} color={focused ? 'white' : '#64748b'} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="insights"
        options={{
          title: 'Insights',
          tabBarIcon: ({ focused }) => (
            <View className={`items-center justify-center w-12 h-8 rounded-full ${focused ? 'bg-[#6366f1]' : 'bg-transparent'}`}>
              <BarChart2 size={20} color={focused ? 'white' : '#64748b'} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <View className={`items-center justify-center w-12 h-8 rounded-full ${focused ? 'bg-[#6366f1]' : 'bg-transparent'}`}>
              <User size={20} color={focused ? 'white' : '#64748b'} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}