import { View, Text, ScrollView, TouchableOpacity, Switch, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  ArrowLeft, 
  Crown, 
  User, 
  Database, 
  Bell, 
  Download, 
  LogOut, 
  ChevronRight 
} from 'lucide-react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';

export default function Profile() {
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <View className="flex-1 bg-[#000000]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        
        {/* 1. HEADER */}
        <View className="flex-row items-center px-4 pt-14 pb-6">
          <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <ArrowLeft color="white" size={24} />
          </TouchableOpacity>
          <Text className="text-white text-3xl font-bold">Profile</Text>
        </View>

        {/* 2. USER INFO CARD */}
        <View className="flex-row items-center px-5 mb-8">
            {/* Avatar */}
            <LinearGradient
                colors={['#6366f1', '#a855f7']}
                className="w-20 h-20 rounded-full items-center justify-center mr-4"
            >
                <Text className="text-white text-2xl font-bold">JD</Text>
            </LinearGradient>
            
            {/* Name & Email */}
            <View>
                <Text className="text-white text-2xl font-bold">John Doe</Text>
                <Text className="text-slate-400 text-sm">john.doe@email.com</Text>
            </View>
        </View>

        {/* 3. PRO PLAN BANNER */}
        <View className="mx-4 mb-8">
            <LinearGradient
                colors={['#0f172a', '#1e293b']}
                className="flex-row items-center justify-between p-4 rounded-2xl border border-slate-800"
            >
                <View className="flex-row items-center">
                    <View className="w-10 h-10 bg-amber-500/10 rounded-full items-center justify-center mr-3 border border-amber-500/20">
                        <Crown size={20} color="#f59e0b" fill="#f59e0b" fillOpacity={0.2} />
                    </View>
                    <View>
                        <Text className="text-white font-bold text-base">Pro Plan</Text>
                        <Text className="text-slate-400 text-xs">Unlimited analyses</Text>
                    </View>
                </View>
                
                <TouchableOpacity>
                    <LinearGradient
                        colors={['#6366f1', '#a855f7']}
                        className="px-4 py-1.5 rounded-full"
                    >
                        <Text className="text-white text-xs font-bold">Upgrade</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </LinearGradient>
        </View>

        {/* 4. SETTINGS LIST */}
        <View className="mx-4 mb-8">
            <Text className="text-white text-lg font-bold mb-4">Settings</Text>
            
            {/* Item 1: Account Settings */}
            <TouchableOpacity className="flex-row items-center justify-between bg-[#0f172a] p-4 rounded-t-2xl border-b border-slate-800">
                <View className="flex-row items-center">
                    <View className="w-8 h-8 rounded-full bg-blue-500/10 items-center justify-center mr-3">
                        <User size={18} color="#3b82f6" />
                    </View>
                    <View>
                        <Text className="text-white font-medium">Account Settings</Text>
                        <Text className="text-slate-400 text-xs">Edit profile & preferences</Text>
                    </View>
                </View>
                <ChevronRight size={20} color="#475569" />
            </TouchableOpacity>

            {/* Item 2: Storage Usage (Progress Bar) */}
            <View className="flex-row items-center justify-between bg-[#0f172a] p-4 border-b border-slate-800">
                <View className="flex-row items-center flex-1 mr-4">
                    <View className="w-8 h-8 rounded-full bg-purple-500/10 items-center justify-center mr-3">
                        <Database size={18} color="#a855f7" />
                    </View>
                    <View className="flex-1">
                        <View className="flex-row justify-between mb-1">
                             <Text className="text-white font-medium">Storage Usage</Text>
                        </View>
                        <Text className="text-slate-400 text-xs mb-2">2.4 GB of 10 GB used</Text>
                        {/* Progress Bar */}
                        <View className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                             <View className="w-[24%] h-full bg-[#a855f7] rounded-full" />
                        </View>
                    </View>
                </View>
            </View>

            {/* Item 3: Notifications (Switch) */}
            <View className="flex-row items-center justify-between bg-[#0f172a] p-4 border-b border-slate-800">
                <View className="flex-row items-center">
                    <View className="w-8 h-8 rounded-full bg-pink-500/10 items-center justify-center mr-3">
                        <Bell size={18} color="#ec4899" />
                    </View>
                    <View>
                        <Text className="text-white font-medium">Notifications</Text>
                        <Text className="text-slate-400 text-xs">Manage your alerts</Text>
                    </View>
                </View>
                <Switch 
                    value={notificationsEnabled}
                    onValueChange={setNotificationsEnabled}
                    trackColor={{ false: '#334155', true: '#6366f1' }}
                    thumbColor={'white'}
                />
            </View>

            {/* Item 4: Export Data */}
            <TouchableOpacity className="flex-row items-center justify-between bg-[#0f172a] p-4 rounded-b-2xl">
                <View className="flex-row items-center">
                    <View className="w-8 h-8 rounded-full bg-amber-500/10 items-center justify-center mr-3">
                        <Download size={18} color="#f59e0b" />
                    </View>
                    <View>
                        <Text className="text-white font-medium">Export Data</Text>
                        <Text className="text-slate-400 text-xs">Download your analytics</Text>
                    </View>
                </View>
                <ChevronRight size={20} color="#475569" />
            </TouchableOpacity>
        </View>

        {/* 5. YOUR STATS */}
        <View className="mx-4 mb-8">
            <Text className="text-white text-lg font-bold mb-4">Your Stats</Text>
            <View className="flex-row justify-between bg-[#0f172a] p-6 rounded-2xl border border-slate-800">
                {/* Col 1 */}
                <View className="items-center flex-1 border-r border-slate-800">
                    <Text className="text-[#8b5cf6] text-2xl font-bold">24</Text>
                    <Text className="text-slate-400 text-xs mt-1">Videos</Text>
                </View>
                {/* Col 2 */}
                <View className="items-center flex-1 border-r border-slate-800">
                    <Text className="text-[#8b5cf6] text-2xl font-bold">78</Text>
                    <Text className="text-slate-400 text-xs mt-1">Avg Score</Text>
                </View>
                {/* Col 3 */}
                <View className="items-center flex-1">
                    <Text className="text-[#8b5cf6] text-2xl font-bold">156</Text>
                    <Text className="text-slate-400 text-xs mt-1">Clips Made</Text>
                </View>
            </View>
        </View>

        {/* 6. FOOTER LINKS */}
        <View className="items-center gap-y-3 mb-8">
            <TouchableOpacity><Text className="text-slate-400 font-medium">Privacy Policy</Text></TouchableOpacity>
            <TouchableOpacity><Text className="text-slate-400 font-medium">Terms of Service</Text></TouchableOpacity>
            <TouchableOpacity><Text className="text-slate-400 font-medium">Help & Support</Text></TouchableOpacity>
        </View>

        {/* 7. LOGOUT BUTTON */}
        <View className="mx-4 mb-6">
            <TouchableOpacity 
                onPress={() => router.replace('/login')}
                className="w-full h-14 border border-red-500/50 bg-red-500/5 rounded-2xl flex-row items-center justify-center"
            >
                <LogOut size={20} color="#ef4444" style={{ marginRight: 8 }} />
                <Text className="text-red-500 font-bold text-lg">Logout</Text>
            </TouchableOpacity>
        </View>

        {/* 8. VERSION INFO */}
        <Text className="text-slate-600 text-center text-xs mb-10">Snippr v1.0.0</Text>

      </ScrollView>
    </View>
  );
}