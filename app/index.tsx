import { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { useRouter, Stack } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from "react-native-reanimated";
import {
  Sparkles,
  Upload,
  TrendingUp,
  ChevronRight,
} from "lucide-react-native";

const { width, height } = Dimensions.get("window");

/* ---------------- SLIDES DATA ---------------- */

const SLIDES = [
  {
    id: "1",
    title: "Welcome to Snippr",
    highlight: "Snippr",
    desc: "AI-powered viral video insights",
    image: require("../assets/onboarding1.png"), // make sure file exists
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

/* ---------------- SLIDE ITEM COMPONENT ---------------- */
/* Hooks are SAFE here (top-level component) */

function SlideItem({
  item,
  index,
  activeIndex,
}: {
  item: any;
  index: number;
  activeIndex: number;
}) {
  // Parallax progress
  const progress = useSharedValue(activeIndex);

  useEffect(() => {
    progress.value = withTiming(activeIndex, { duration: 400 });
  }, [activeIndex]);

  const imageStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(
          progress.value,
          [index - 1, index, index + 1],
          [-40, 0, 40],
        ),
      },
    ],
  }));

  // Icon scale animation
  const iconScale = useSharedValue(0);

  useEffect(() => {
    iconScale.value = withTiming(1, { duration: 600 });
  }, []);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  return (
    <View style={{ width, height }}>
      {/* IMAGE SECTION */}
      <View
        style={{
          width,
          height: height * 0.6,
          borderBottomLeftRadius: 50,
          borderBottomRightRadius: 50,
          overflow: "hidden",
          backgroundColor: "#000",
        }}
      >
        <Animated.View style={[{ flex: 1 }, imageStyle]}>
          <Image
            source={item.image}
            style={{
              width,
              height: height * 0.6,
            }}
            contentFit="cover"
            transition={0}
            cachePolicy="memory-disk"
            priority="high"
          />
        </Animated.View>
      </View>

      {/* CONTENT SECTION */}
      <View
        style={{
          marginTop: -40,
          flex: 1,
          alignItems: "center",
          paddingHorizontal: 24,
        }}
      >
        {/* ICON */}
        <Animated.View style={iconStyle}>
          <LinearGradient
            colors={["#6366f1", "#a855f7"]}
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 24,
              borderWidth: 4,
              borderColor: "black",
            }}
          >
            <item.icon color="white" size={32} />
          </LinearGradient>
        </Animated.View>

        {/* TITLE */}
        <Text className="text-white text-4xl font-bold text-center mb-2">
          {item.title.replace(item.highlight, "")}
          <Text className="text-[#a855f7]">{item.highlight}</Text>
        </Text>

        {/* DESCRIPTION */}
        <Text className="text-gray-400 text-center text-lg mb-8 leading-6">
          {item.desc}
        </Text>

        {/* DOTS */}
        <View className="flex-row gap-2 mb-8">
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={{
                height: 8,
                width: i === activeIndex ? 32 : 8,
                borderRadius: 4,
                backgroundColor: i === activeIndex ? "#a855f7" : "#374151",
              }}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

/* ---------------- MAIN SCREEN ---------------- */

export default function Onboarding() {
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      const next = activeIndex + 1;
      setActiveIndex(next);
      flatListRef.current?.scrollToIndex({
        index: next,
        animated: true,
      });
    } else {
      router.replace("/login");
    }
  };

  return (
    <View className="flex-1 bg-black">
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
        getItemLayout={(_, i) => ({
          length: width,
          offset: width * i,
          index: i,
        })}
        renderItem={({ item, index }) => (
          <SlideItem item={item} index={index} activeIndex={activeIndex} />
        )}
      />

      {/* BUTTON */}
      <View className="absolute bottom-10 left-6 right-6">
        <TouchableOpacity onPress={handleNext} activeOpacity={0.85}>
          <LinearGradient
            colors={["#5b7fff", "#a855f7"]}
            style={{
              height: 56,
              borderRadius: 28,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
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
  );
}
