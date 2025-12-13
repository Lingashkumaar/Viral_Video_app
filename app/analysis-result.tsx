import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  ArrowLeft,
  Zap,
  Heart,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  Activity,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, {
  Circle,
  Path,
  Defs,
  LinearGradient as SvgGradient,
  Stop,
} from "react-native-svg";

export default function AnalysisReport() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (params.analysisData) {
      try {
        const parsed = JSON.parse(params.analysisData as string);
        setData(parsed);
      } catch (e) {
        console.error("Data Parse Error", e);
      }
    }
  }, [params.analysisData]);

  // --- 1. DATA EXTRACTION ---
  const viralScore = data?.viral_result?.score || 0;
  const viralSummary =
    data?.viral_result?.summary_text || "Analyzing content...";
  const highlights = data?.key_highlights || [];

  // Emotions
  const emotions = data?.emotional_analysis_percentages || {
    happy: 0,
    excited: 0,
    suspense: 0,
    calm: 0,
  };
  const emotionData = [
    { label: "Happy", val: emotions.happy || 0, color: ["#6366f1", "#8b5cf6"] },
    {
      label: "Excited",
      val: emotions.excited || 0,
      color: ["#8b5cf6", "#d946ef"],
    },
    {
      label: "Suspense",
      val: emotions.suspense || 0,
      color: ["#f59e0b", "#f97316"],
    },
    { label: "Calm", val: emotions.calm || 0, color: ["#3b82f6", "#60a5fa"] },
  ];

  // Curve Data
  const sceneCurve = data?.scene_breakdown_curve || [];
  const sceneValues = sceneCurve.map((s: any) => s.value || 0);
  const audience = data?.audience_predictions || {};
  const weeklyTrend = audience?.weekly_trend_graph || [
    50, 50, 50, 50, 50, 50, 50,
  ];

  // --- 2. CALCULATIONS ---
  const radius = 55;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (viralScore / 100) * circumference;

  // Manual Bar Height Calculation (Chart Height = 120px)
  const MAX_BAR_HEIGHT = 120;

  const getSmoothPath = (values: number[], height: number, width: number) => {
    if (values.length === 0) return "";
    const stepX = width / (values.length - 1);
    let d = `M 0 ${height - (values[0] / 100) * height}`;
    values.forEach((val, index) => {
      if (index === 0) return;
      const x = index * stepX;
      const y = height - (val / 100) * height;
      d += ` L ${x} ${y}`;
    });
    return d;
  };

  const getHighlightIcon = (type: string) => {
    if (type?.includes("energy")) return <Zap size={18} color="#facc15" />;
    if (type?.includes("emotion")) return <Heart size={18} color="#f472b6" />;
    if (type?.includes("viral"))
      return <TrendingUp size={18} color="#4ade80" />;
    return <CheckCircle size={18} color="#94a3b8" />;
  };

  return (
    <View className="flex-1 bg-[#000000]">
      {/* HEADER */}
      <View className="flex-row items-center px-4 pt-14 pb-4 bg-[#020617] border-b border-slate-900 z-10">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mr-4 p-2 bg-slate-800 rounded-full"
        >
          <ArrowLeft color="white" size={24} />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Analysis Results</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* 1. VIDEO HEADER */}
        <View className="w-full h-56 relative">
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000",
            }}
            className="w-full h-full opacity-80"
            resizeMode="cover"
          />
          <LinearGradient
            colors={["transparent", "#020617"]}
            className="absolute w-full h-full"
          />
          <View className="absolute bottom-4 left-4 right-4">
            <Text className="text-white text-2xl font-bold shadow-black shadow-lg mb-1">
              Video Analysis
            </Text>
            <View className="flex-row items-center">
              <View
                className={`px-2 py-0.5 rounded border ${viralScore > 70 ? "bg-emerald-500/10 border-emerald-500/20" : "bg-amber-500/10 border-amber-500/20"}`}
              >
                <Text
                  className={`font-bold ${viralScore > 70 ? "text-emerald-400" : "text-amber-400"}`}
                >
                  Viral Score: {viralScore}/100
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* 2. VIRAL SCORE */}
        <View className="mx-4 mt-6 bg-[#0f172a] rounded-2xl p-6 border border-slate-800 items-center">
          <Text className="text-white font-bold text-lg w-full mb-4">
            Viral Potential Score
          </Text>
          <View className="items-center justify-center w-40 h-40 relative">
            <Svg height="140" width="140" viewBox="0 0 140 140">
              <Circle
                cx="70"
                cy="70"
                r={radius}
                stroke="#1e293b"
                strokeWidth="10"
                fill="none"
              />
              <Circle
                cx="70"
                cy="70"
                r={radius}
                stroke="#8b5cf6"
                strokeWidth="10"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                rotation="-90"
                origin="70, 70"
              />
            </Svg>
            <View className="absolute items-center justify-center">
              <Text className="text-white text-4xl font-bold">
                {viralScore}
              </Text>
            </View>
          </View>
          <Text className="text-slate-400 text-center text-xs mt-4 px-2 italic leading-5">
            "{viralSummary}"
          </Text>
        </View>

        {/* 3. KEY HIGHLIGHTS */}
        <View className="mx-4 mt-4 bg-[#0f172a] rounded-2xl overflow-hidden border border-slate-800">
          <View className="bg-[#1e293b] p-3 border-b border-slate-800 flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Zap size={16} color="#a855f7" className="mr-2" />
              <Text className="text-white font-bold">
                Key Highlights Detected
              </Text>
            </View>
          </View>
          <View className="p-4 gap-y-4">
            {highlights.map((h: any, i: number) => (
              <View key={i} className="flex-row items-center justify-between">
                <View className="flex-row items-center flex-1 mr-4">
                  {getHighlightIcon(h.type)}
                  <Text
                    className="text-slate-300 ml-3 text-sm font-medium"
                    numberOfLines={1}
                  >
                    {h.description}
                  </Text>
                </View>
                <Text className="text-slate-500 text-xs font-mono">
                  {h.timestamp}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* 4. EMOTIONAL ANALYSIS (FIXED BAR CHART) */}
        <View className="mx-4 mt-4 bg-[#0f172a] rounded-2xl p-5 border border-slate-800">
          <View className="flex-row items-center mb-6">
            <Heart size={16} color="#ec4899" className="mr-2" />
            <Text className="text-white font-bold">Emotional Analysis</Text>
          </View>

          {/* CHART AREA */}
          <View
            className="flex-row items-end justify-between px-2"
            style={{ height: 160 }}
          >
            {emotionData.map((item, index) => {
              // Calculate exact pixel height for the bar (Max 120px)
              const barHeight = (Math.max(item.val, 5) / 100) * MAX_BAR_HEIGHT;

              return (
                <View key={index} className="items-center w-[20%]">
                  {/* THE BAR */}
                  <LinearGradient
                    colors={item.color as any}
                    style={{
                      height: barHeight,
                      width: "100%",
                      borderTopLeftRadius: 8,
                      borderTopRightRadius: 8,
                    }}
                  />

                  {/* LABEL BELOW */}
                  <Text className="text-slate-400 text-[10px] mt-2 text-center">
                    {item.label}
                  </Text>

                  {/* PERCENTAGE TEXT (Absolute positioned inside/above bar) */}
                  <Text className="absolute bottom-8 text-white font-bold text-xs shadow-black shadow-sm mb-1">
                    {item.val}%
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* 5. SCENE BREAKDOWN */}
        <View className="mx-4 mt-4 bg-[#0f172a] rounded-2xl p-5 border border-slate-800">
          <View className="flex-row items-center mb-4">
            <Activity size={16} color="#f59e0b" className="mr-2" />
            <Text className="text-white font-bold">Scene Breakdown</Text>
          </View>
          <View className="h-40 relative items-center justify-center w-full overflow-hidden">
            <Svg
              height="100%"
              width="100%"
              viewBox="0 0 300 100"
              preserveAspectRatio="none"
            >
              <Defs>
                <SvgGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#3b82f6" stopOpacity="0.6" />
                  <Stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
                </SvgGradient>
              </Defs>
              <Path
                d={`${getSmoothPath(sceneValues, 100, 300)} L 300 100 L 0 100 Z`}
                fill="url(#grad)"
              />
              <Path
                d={getSmoothPath(sceneValues, 100, 300)}
                fill="none"
                stroke="#60a5fa"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {sceneValues.map((val: number, i: number) => (
                <Circle
                  key={i}
                  cx={i * (300 / (sceneValues.length - 1))}
                  cy={100 - (val / 100) * 100}
                  r="4"
                  fill="#fff"
                  stroke="#3b82f6"
                  strokeWidth="2"
                />
              ))}
            </Svg>
            <View className="flex-row justify-between w-full mt-2">
              {sceneCurve.map((pt: any, i: number) => (
                <Text
                  key={i}
                  className="text-slate-500 text-[9px] w-10 text-center"
                >
                  {pt.phase_label}
                </Text>
              ))}
            </View>
          </View>
        </View>

        {/* 6. AUDIENCE PREDICTIONS */}
        <View className="mx-4 mt-4 bg-[#0f172a] rounded-2xl p-5 border border-slate-800 mb-8">
          <View className="flex-row items-center mb-4">
            <TrendingUp size={16} color="#4ade80" className="mr-2" />
            <Text className="text-white font-bold">Audience Predictions</Text>
          </View>
          <View className="h-32 mb-6 w-full">
            <Svg
              height="100%"
              width="100%"
              viewBox="0 0 300 100"
              preserveAspectRatio="none"
            >
              <Path
                d={getSmoothPath(weeklyTrend, 100, 300)}
                fill="none"
                stroke="#a855f7"
                strokeWidth="3"
              />
            </Svg>
            <View className="flex-row justify-between w-full px-1">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
                <Text key={i} className="text-slate-600 text-[9px]">
                  {d}
                </Text>
              ))}
            </View>
          </View>
          <View className="gap-y-3">
            <View>
              <Text className="text-slate-400 text-xs mb-1">
                Best Audience Age
              </Text>
              <View className="flex-row items-center">
                <Users size={14} color="#fff" />
                <Text className="text-white font-bold ml-2">
                  {audience.best_audience_age || "N/A"}
                </Text>
              </View>
            </View>
            <View>
              <Text className="text-slate-400 text-xs mb-1">
                Peak Posting Time
              </Text>
              <View className="flex-row items-center">
                <Clock size={14} color="#fff" />
                <Text className="text-white font-bold ml-2">
                  {audience.peak_posting_time || "N/A"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* 7. FOOTER BUTTON */}
        <View className="px-4 pb-10">
          <TouchableOpacity className="w-full" activeOpacity={0.8}>
            <LinearGradient
              colors={["#6366f1", "#a855f7"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="py-4 rounded-xl items-center shadow-lg shadow-purple-500/30"
            >
              <Text className="text-white font-bold text-lg">
                View Viral Clip Suggestions
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
