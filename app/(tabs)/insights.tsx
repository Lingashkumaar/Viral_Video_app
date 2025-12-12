import { View, Text, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Video, Activity, Award, Clock, Target, Zap, ArrowUpRight } from 'lucide-react-native';
import Svg, { Path, Circle, Line, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

const { width } = Dimensions.get('window');

// DUMMY DATA FOR CHART (Jan - Jun)
const CHART_DATA = [45, 55, 62, 58, 75, 88]; 
const LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

export default function Insights() {
  return (
    <View className="flex-1 bg-[#000000]">
      <ScrollView className="flex-1 px-4 pt-6" showsVerticalScrollIndicator={false}>
        
        {/* 1. HEADER */}
        <View className="mb-6">
          <Text className="text-white text-3xl font-bold text-[#a855f7]">Insights</Text>
          <Text className="text-slate-400 text-sm">Your performance overview</Text>
        </View>

        {/* 2. TOP STATS GRID */}
        <View className="flex-row gap-4 mb-6">
          {/* Card 1: Videos Analyzed */}
          <View className="flex-1 bg-[#0f172a] rounded-2xl p-4 border border-slate-800">
            <View className="w-8 h-8 rounded-full bg-blue-500/20 items-center justify-center mb-2">
              <Video size={16} color="#3b82f6" />
            </View>
            <Text className="text-white text-3xl font-bold">24</Text>
            <Text className="text-slate-400 text-xs">Videos Analyzed</Text>
          </View>

          {/* Card 2: Avg Viral Score */}
          <View className="flex-1 bg-[#0f172a] rounded-2xl p-4 border border-slate-800">
            <View className="w-8 h-8 rounded-full bg-purple-500/20 items-center justify-center mb-2">
              <Activity size={16} color="#a855f7" />
            </View>
            <Text className="text-white text-3xl font-bold">78</Text>
            <Text className="text-slate-400 text-xs">Avg Viral Score</Text>
          </View>
        </View>

        {/* 3. TOP PERFORMING VIDEO STRIP */}
        <View className="flex-row items-center bg-[#0f172a] rounded-xl p-3 border border-slate-800 mb-6">
          <View className="w-8 h-8 rounded-full bg-amber-500/20 items-center justify-center mr-3 border border-amber-500/30">
            <Award size={16} color="#f59e0b" />
          </View>
          <View className="flex-1">
             <Text className="text-slate-400 text-xs font-medium">Top Performing Video</Text>
             <Text className="text-white text-sm font-bold">Summer Beach Vlog 2024</Text>
          </View>
          <View className="bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
             <Text className="text-emerald-500 text-xs font-bold">Score: 94</Text>
          </View>
        </View>

        {/* 4. PERFORMANCE TREND CHART */}
        <View className="bg-[#0f172a] rounded-3xl p-5 border border-slate-800 mb-6">
           <View className="flex-row justify-between items-center mb-4">
              <Text className="text-white text-lg font-bold">Performance Trend</Text>
              <View className="flex-row items-center">
                 <ArrowUpRight size={16} color="#22c55e" />
                 <Text className="text-[#22c55e] font-bold ml-1">+23%</Text>
              </View>
           </View>

           {/* SVG LINE CHART */}
           <View className="h-48 relative">
              <Svg height="100%" width="100%" viewBox="0 0 300 200">
                <Defs>
                  <SvgLinearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0" stopColor="#6366f1" stopOpacity="1" />
                    <Stop offset="1" stopColor="#a855f7" stopOpacity="1" />
                  </SvgLinearGradient>
                </Defs>

                {/* Grid Lines */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <Line 
                    key={i} 
                    x1="0" y1={i * 40 + 20} 
                    x2="300" y2={i * 40 + 20} 
                    stroke="#1e293b" 
                    strokeWidth="1" 
                  />
                ))}

                {/* Y-Axis Labels */}
                <View className="absolute left-0 top-0 h-full justify-between pb-6">
                   <Text className="text-slate-600 text-[10px]">100</Text>
                   <Text className="text-slate-600 text-[10px]">75</Text>
                   <Text className="text-slate-600 text-[10px]">50</Text>
                   <Text className="text-slate-600 text-[10px]">25</Text>
                   <Text className="text-slate-600 text-[10px]">0</Text>
                </View>

                {/* The Trend Line */}
                <Path
                  d="M30 110 C 70 100, 120 90, 150 80 S 220 50, 280 30"
                  fill="none"
                  stroke="url(#lineGrad)"
                  strokeWidth="4"
                />

                {/* Data Dots */}
                {/* Manually placed to match the path for visual simplicity */}
                <Circle cx="30" cy="110" r="6" fill="#6366f1" stroke="#0f172a" strokeWidth="2" />
                <Circle cx="90" cy="100" r="6" fill="#7c3aed" stroke="#0f172a" strokeWidth="2" />
                <Circle cx="150" cy="80" r="6" fill="#8b5cf6" stroke="#0f172a" strokeWidth="2" />
                <Circle cx="210" cy="85" r="6" fill="#a855f7" stroke="#0f172a" strokeWidth="2" />
                <Circle cx="260" cy="55" r="6" fill="#c084fc" stroke="#0f172a" strokeWidth="2" />
                <Circle cx="280" cy="30" r="6" fill="#d8b4fe" stroke="#0f172a" strokeWidth="2" />

              </Svg>

              {/* X-Axis Labels */}
              <View className="flex-row justify-between pl-8 mt-2">
                 {LABELS.map((label, i) => (
                    <Text key={i} className="text-slate-500 text-xs">{label}</Text>
                 ))}
              </View>
           </View>
        </View>

        {/* 5. AI RECOMMENDATIONS */}
        <View className="mb-6">
           <Text className="text-[#8b5cf6] font-bold text-lg mb-3">AI Recommendations</Text>
           
           <View className="bg-[#0f172a] rounded-2xl p-4 border border-slate-800 gap-y-6">
              
              {/* Rec 1 */}
              <View className="flex-row">
                 <View className="w-8 h-8 rounded-full bg-blue-500/20 items-center justify-center mt-1 mr-3">
                    <Clock size={16} color="#3b82f6" />
                 </View>
                 <View className="flex-1">
                    <Text className="text-white font-bold text-sm mb-1">Best Posting Time</Text>
                    <Text className="text-slate-400 text-xs leading-4">Your audience is most active on weekends between 6-8 PM</Text>
                 </View>
              </View>

              {/* Rec 2 */}
              <View className="flex-row">
                 <View className="w-8 h-8 rounded-full bg-purple-500/20 items-center justify-center mt-1 mr-3">
                    <Target size={16} color="#a855f7" />
                 </View>
                 <View className="flex-1">
                    <Text className="text-white font-bold text-sm mb-1">Recommended Format</Text>
                    <Text className="text-slate-400 text-xs leading-4">Short-form vertical videos (30-60s) perform best for your content</Text>
                 </View>
              </View>

              {/* Rec 3 */}
              <View className="flex-row">
                 <View className="w-8 h-8 rounded-full bg-amber-500/20 items-center justify-center mt-1 mr-3">
                    <Zap size={16} color="#f59e0b" />
                 </View>
                 <View className="flex-1">
                    <Text className="text-white font-bold text-sm mb-1">Trending Topics</Text>
                    <Text className="text-slate-400 text-xs leading-4">Travel vlogs, lifestyle content, and tutorial videos are trending in your niche</Text>
                 </View>
              </View>
           </View>
        </View>

        {/* 6. CONTENT CATEGORIES */}
        <View className="bg-[#0f172a] rounded-2xl p-5 border border-slate-800 mb-10">
           <Text className="text-white text-lg font-bold mb-4">Content Categories</Text>
           
           {/* Item 1: Lifestyle */}
           <View className="mb-4">
              <View className="flex-row justify-between mb-2">
                 <Text className="text-white text-sm">Lifestyle</Text>
                 <Text className="text-slate-400 text-xs">12 videos</Text>
              </View>
              <View className="w-full h-2 bg-slate-800 rounded-full">
                 <View className="w-[50%] h-full bg-blue-500 rounded-full" />
              </View>
           </View>

           {/* Item 2: Tutorial */}
           <View className="mb-4">
              <View className="flex-row justify-between mb-2">
                 <Text className="text-white text-sm">Tutorial</Text>
                 <Text className="text-slate-400 text-xs">7 videos</Text>
              </View>
              <View className="w-full h-2 bg-slate-800 rounded-full">
                 <View className="w-[30%] h-full bg-purple-500 rounded-full" />
              </View>
           </View>

           {/* Item 3: Review */}
           <View className="mb-4">
              <View className="flex-row justify-between mb-2">
                 <Text className="text-white text-sm">Review</Text>
                 <Text className="text-slate-400 text-xs">3 videos</Text>
              </View>
              <View className="w-full h-2 bg-slate-800 rounded-full">
                 <View className="w-[15%] h-full bg-pink-500 rounded-full" />
              </View>
           </View>

           {/* Item 4: Vlog */}
           <View>
              <View className="flex-row justify-between mb-2">
                 <Text className="text-white text-sm">Vlog</Text>
                 <Text className="text-slate-400 text-xs">2 videos</Text>
              </View>
              <View className="w-full h-2 bg-slate-800 rounded-full">
                 <View className="w-[10%] h-full bg-amber-500 rounded-full" />
              </View>
           </View>

        </View>

      </ScrollView>
    </View>
  );
}