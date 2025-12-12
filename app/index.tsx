import { useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { useRouter, Stack } from "expo-router"; // Import Stack to fix the header
import { LinearGradient } from "expo-linear-gradient";
import {
  Sparkles,
  Upload,
  TrendingUp,
  ChevronRight,
} from "lucide-react-native";

// 1. Get exact device dimensions
const { width, height } = Dimensions.get("window");

const SLIDES = [
  {
    id: "1",
    title: "Welcome to Snippr",
    highlight: "Snippr",
    desc: "AI-powered viral video insights",
    image: require("../assets/onboarding1.png"),
    icon: Sparkles,
  },
  {
    id: "2",
    title: "Upload Any Video",
    highlight: "Video",
    desc: "Snippr detects trends, emotions & viral potential",
    image: require("../assets/onboarding2.png"),
    icon: Upload,
  },
  {
    id: "3",
    title: "Make Your Videos Go",
    highlight: "Viral",
    desc: "Powerful reports & actionable insights",
    image: require("../assets/onboarding3.png"),
    icon: TrendingUp,
  },
];

export default function Onboarding() {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const router = useRouter();

  const handleButtonPress = () => {
    if (activeIndex < SLIDES.length - 1) {
      const nextIndex = activeIndex + 1;
      setActiveIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    } else {
      router.replace("/login");
    }
  };

  return (
    <View className="flex-1 bg-black">
      {/* 2. FORCE REMOVE HEADER (Fixes the white bar at the top) */}
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        // 3. FORCE LAYOUT CALCULATION
        getItemLayout={(data, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        renderItem={({ item }) => (
          <View style={{ width: width, height: height }}>
            
            {/* 4. IMAGE CONTAINER (Top 60%) */}
            <View
              style={{
                width: width, // FORCE EXACT WIDTH
                height: height * 0.6,
                borderBottomLeftRadius: 50,
                borderBottomRightRadius: 50,
                overflow: "hidden",
                backgroundColor: "#1a1a1a", // Fallback color if image fails
                alignItems: "center",
              }}
            >
              {/* 5. THE IMAGE (Fixed to fill container) */}
              <Image
                source={item.image}
                style={{
                  width: width, // FORCE EXACT WIDTH (Fixes small square bug)
                  height: height * 0.6, // FORCE EXACT HEIGHT
                }}
                resizeMode="cover"
              />
            </View>

            {/* 6. CONTENT CONTAINER (Bottom 40%) */}
            {/* Negative margin pulls it up over the image curve */}
            <View 
              style={{ 
                marginTop: -40, 
                flex: 1, 
                alignItems: 'center',
                paddingHorizontal: 24
              }}
            >
              
              {/* Floating Icon */}
              <LinearGradient
                colors={["#6366f1", "#a855f7"]}
                className="items-center justify-center mb-6 shadow-lg shadow-purple-500/50 border-4 border-black"
                style={{ 
                  width: 80, 
                  height: 80, 
                  borderRadius: 40 // Fixed: Number for radius
                }} 
              >
                <item.icon color="white" size={32} />
              </LinearGradient>

              {/* Title */}
              <Text className="text-white text-4xl font-bold text-center mb-2">
                {item.title.replace(item.highlight, "")}
                <Text className="text-[#a855f7]">{item.highlight}</Text>
              </Text>

              {/* Description */}
              <Text className="text-gray-400 text-center text-lg mb-8 px-2 leading-6">
                {item.desc}
              </Text>

              {/* Pagination Dots */}
              <View className="flex-row gap-2 mb-8">
                {SLIDES.map((_, i) => (
                  <View
                    key={i}
                    className={`h-2 transition-all duration-300 ${i === activeIndex ? "bg-[#a855f7]" : "bg-gray-700"}`}
                    style={{ 
                      width: i === activeIndex ? 32 : 8,
                      borderRadius: 4 // Fixed: Number for radius
                    }} 
                  />
                ))}
              </View>

              {/* Button */}
              <TouchableOpacity
                onPress={handleButtonPress}
                className="w-full"
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["#5b7fff", "#a855f7"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className="w-full h-14 flex-row items-center justify-center"
                  style={{ borderRadius: 28 }} // Fixed: Number for radius
                >
                  <Text className="text-white font-bold text-lg mr-2">
                    {activeIndex === SLIDES.length - 1
                      ? "Continue to App"
                      : "Get Started"}
                  </Text>
                  <ChevronRight color="white" size={24} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}