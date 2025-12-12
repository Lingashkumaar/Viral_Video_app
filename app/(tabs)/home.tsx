import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, CheckCircle2, Clock, PlayCircle } from 'lucide-react-native';
import { useRouter } from 'expo-router';

// DUMMY DATA FOR RECENT ANALYSES
const RECENT_ITEMS = [
  {
    id: 1,
    title: 'Summer Beach Vlog 2024',
    status: 'Completed',
    score: 87,
    time: '2 hours ago',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=200', // Beach
  },
  {
    id: 2,
    title: 'Product Review: Tech Gadgets',
    status: 'Analyzing...',
    score: null,
    time: '5 minutes ago',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=200', // Tech
  },
  {
    id: 3,
    title: 'Cooking Tutorial: Pasta Recipe',
    status: 'Completed',
    score: 72,
    time: '1 day ago',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=200', // Pasta
  },
  {
    id: 4,
    title: 'Fitness Workout Routine',
    status: 'Completed',
    score: 94,
    time: '3 days ago',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=200', // Gym
  },
];

export default function Home() {
    const router = useRouter();
    
  return (
    <View className="flex-1 bg-black">
      <ScrollView className="flex-1 px-4 pt-6">
        
        {/* 1. TOP BAR */}
        <View className="flex-row justify-between items-center mb-8">
          <Text className="text-white text-3xl font-bold">
            Snippr
          </Text>
          {/* Profile Avatar (Initials JD) */}
          <LinearGradient
            colors={['#6366f1', '#a855f7']}
            className="w-10 h-10 rounded-full items-center justify-center"
            style={{borderRadius:100}}
          >
            <Text className="text-white font-bold">JD</Text>
          </LinearGradient>
        </View>

        {/* 2. UPLOAD HERO SECTION */}
        <View className="w-full h-48 rounded-3xl overflow-hidden mb-8 relative border border-slate-800"
        style={{borderRadius:30}} 
        >
          <LinearGradient
             // Dark gradient background
            colors={['#1a1a2e', '#16213e', '#0f0f1a']}
            className="absolute w-full h-full"
          />
          
          <TouchableOpacity 
            className="flex-1 items-center justify-center"
            activeOpacity={0.8}
            onPress={() => router.push('/upload')}
          >
             {/* Glow Effect behind the button */}
            <View className="items-center">
              <LinearGradient
                colors={['#6366f1', '#a855f7']}
                className="w-20 h-20 rounded-full items-center justify-center mb-4 shadow-lg shadow-purple-500/50"
                style={{borderRadius:100}}
              >
                <Plus color="white" size={40} strokeWidth={3} />
              </LinearGradient>
              
              <Text className="text-[#a855f7] text-lg font-bold">
                Upload Video for Analysis
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* 3. RECENT ANALYSES HEADER */}
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-white text-xl font-bold">Recent Analyses</Text>
          <TouchableOpacity>
            <Text className="text-[#6366f1] font-semibold">View All</Text>
          </TouchableOpacity>
        </View>

        {/* 4. ANALYSES LIST */}
        <View className="pb-24">
          {RECENT_ITEMS.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              className="w-full bg-[#111] rounded-2xl p-3 mb-4 flex-row items-center border border-slate-800"
              style={{borderRadius:10}}
            >
              {/* Thumbnail Image */}
              <Image 
                source={{ uri: item.image }} 
                className="w-20 h-20 rounded-xl bg-slate-800"
                resizeMode="cover"
              />

              {/* Text Info */}
              <View className="flex-1 ml-4 justify-center">
                <Text className="text-white font-bold text-base mb-1" numberOfLines={1}>
                  {item.title}
                </Text>
                
                {/* Status Row */}
                <View className="flex-row items-center mb-1">
                  {item.status === 'Completed' ? (
                    <>
                      <CheckCircle2 size={14} color="#22c55e" />
                      <Text className="text-[#22c55e] text-xs font-bold ml-1">Completed</Text>
                      {/* Score Badge */}
                      <View className="ml-3 bg-[#064e3b] px-2 py-0.5 rounded-md border border-[#22c55e]">
                         <Text className="text-[#4ade80] text-xs font-bold">Score: {item.score}</Text>
                      </View>
                    </>
                  ) : (
                    <>
                      {/* Simulating a spinner icon with a clock for now */}
                      <Clock size={14} color="#3b82f6" />
                      <Text className="text-[#3b82f6] text-xs font-bold ml-1">Analyzing...</Text>
                    </>
                  )}
                </View>

                {/* Time Row */}
                <View className="flex-row items-center">
                   <Clock size={12} color="#6b7280" />
                   <Text className="text-gray-500 text-xs ml-1">{item.time}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}