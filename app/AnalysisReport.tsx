import { useState, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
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
        setData(JSON.parse(params.analysisData as string));
      } catch (e) {
        console.error("Parse error", e);
      }
    }
  }, [params.analysisData]);

  /* ---------------- DATA ---------------- */
  const viralScore = data?.viral_result?.score ?? 0;
  const viralSummary =
    data?.viral_result?.summary_text ?? "Analyzing content...";
  const highlights = data?.key_highlights ?? [];

  const emotions = data?.emotional_analysis_percentages ?? {
    happy: 0,
    excited: 0,
    suspense: 0,
    calm: 0,
  };

  const emotionData = [
    { label: "Happy", val: emotions.happy, color: ["#6366f1", "#8b5cf6"] },
    { label: "Excited", val: emotions.excited, color: ["#8b5cf6", "#d946ef"] },
    {
      label: "Suspense",
      val: emotions.suspense,
      color: ["#f59e0b", "#f97316"],
    },
    { label: "Calm", val: emotions.calm, color: ["#3b82f6", "#60a5fa"] },
  ];

  const sceneCurve = data?.scene_breakdown_curve ?? [];
  const sceneValues = sceneCurve.map((s: any) => s.value ?? 0);

  const audience = data?.audience_predictions ?? {};
  const weeklyTrend = audience?.weekly_trend_graph ?? [];

  /* ---------------- SVG HELPERS (SAFE) ---------------- */
  const radius = 55;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (viralScore / 100) * circumference;
  const MAX_BAR_HEIGHT = 120;

  const getSafePath = (values: number[], h: number, w: number) => {
    if (!values || values.length < 2) return null;

    const stepX = w / (values.length - 1);
    let d = `M 0 ${h - (values[0] / 100) * h}`;

    for (let i = 1; i < values.length; i++) {
      d += ` L ${i * stepX} ${h - (values[i] / 100) * h}`;
    }

    return d;
  };

  const scenePath = getSafePath(sceneValues, 100, 300);
  const weeklyPath = getSafePath(weeklyTrend, 100, 300);

  const getHighlightIcon = (type: string) => {
    if (type?.includes("energy"))
      return <Ionicons name="flash-outline" size={18} color="#facc15" />;
    if (type?.includes("emotion"))
      return <Ionicons name="heart-outline" size={18} color="#f472b6" />;
    if (type?.includes("viral"))
      return <Ionicons name="trending-up-outline" size={18} color="#4ade80" />;
    return (
      <Ionicons name="checkmark-circle-outline" size={18} color="#94a3b8" />
    );
  };

  /* ---------------- UI ---------------- */
  return (
    <View className="flex-1 bg-black">
      {/* HEADER */}
      <View className="flex-row items-center px-4 pt-14 pb-4 bg-[#020617] border-b border-slate-900">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mr-4 p-2 bg-slate-800 rounded-full"
        >
          <Ionicons name="arrow-back-outline" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Analysis Results</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HERO */}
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
          <View className="absolute bottom-4 left-4">
            <Text className="text-white text-2xl font-bold">
              Video Analysis
            </Text>
            <Text className="text-amber-400 font-bold">
              Viral Score: {viralScore}/100
            </Text>
          </View>
        </View>

        {/* VIRAL SCORE */}
        <View className="mx-4 mt-6 bg-[#0f172a] rounded-2xl p-6 border border-slate-800 items-center">
          <Text className="text-white font-bold text-lg mb-4 w-full">
            Viral Potential Score
          </Text>

          <View className="w-40 h-40 relative items-center justify-center">
            <Svg width={140} height={140} viewBox="0 0 140 140">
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
                origin="70,70"
              />
            </Svg>

            <View className="absolute inset-0 items-center justify-center">
              <Text className="text-white text-4xl font-bold">
                {viralScore}
              </Text>
            </View>
          </View>

          <Text className="text-slate-400 text-xs mt-4 italic text-center px-2">
            "{viralSummary}"
          </Text>
        </View>

        {/* KEY HIGHLIGHTS */}
        <View className="mx-4 mt-4 bg-[#0f172a] rounded-2xl border border-slate-800">
          <View className="bg-[#1e293b] p-3 flex-row items-center">
            <Ionicons name="flash-outline" size={16} color="#a855f7" />
            <Text className="text-white font-bold ml-2">
              Key Highlights Detected
            </Text>
          </View>

          <View className="p-4 gap-y-4">
            {highlights.map((h: any, i: number) => (
              <View key={i} className="flex-row justify-between items-center">
                <View className="flex-row items-center flex-1 mr-4">
                  {getHighlightIcon(h.type)}
                  <Text
                    className="text-slate-300 ml-3 text-sm"
                    numberOfLines={1}
                  >
                    {h.description}
                  </Text>
                </View>
                <Text className="text-slate-500 text-xs">{h.timestamp}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* EMOTIONAL ANALYSIS */}
        <View className="mx-4 mt-4 bg-[#0f172a] rounded-2xl p-5 border border-slate-800">
          <View className="flex-row items-center mb-6">
            <Ionicons name="heart-outline" size={16} color="#ec4899" />
            <Text className="text-white font-bold ml-2">
              Emotional Analysis
            </Text>
          </View>

          <View className="flex-row items-end justify-between h-40">
            {emotionData.map((item, i) => (
              <View key={i} className="flex-1 items-center">
                <LinearGradient
                  colors={item.color as any}
                  style={{
                    height: (Math.max(item.val, 5) / 100) * MAX_BAR_HEIGHT,
                    width: "70%",
                    borderTopLeftRadius: 8,
                    borderTopRightRadius: 8,
                  }}
                />
                <Text className="text-white text-xs font-bold mt-1">
                  {item.val}%
                </Text>
                <Text className="text-slate-400 text-[10px] mt-1">
                  {item.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* SCENE BREAKDOWN */}
        <View className="mx-4 mt-4 bg-[#0f172a] rounded-2xl p-5 border border-slate-800">
          <View className="flex-row items-center mb-4">
            <Ionicons name="pulse-outline" size={16} color="#f59e0b" />
            <Text className="text-white font-bold ml-2">Scene Breakdown</Text>
          </View>

          <View className="h-40">
            <Svg viewBox="0 0 300 100" width="100%" height="100%">
              <Defs>
                <SvgGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#3b82f6" stopOpacity="0.6" />
                  <Stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
                </SvgGradient>
              </Defs>

              {scenePath && (
                <>
                  <Path
                    d={`${scenePath} L 300 100 L 0 100 Z`}
                    fill="url(#grad)"
                  />
                  <Path
                    d={scenePath}
                    stroke="#60a5fa"
                    strokeWidth="3"
                    fill="none"
                  />
                </>
              )}
            </Svg>

            <View className="flex-row justify-between mt-2">
              {sceneCurve.map((p: any, i: number) => (
                <Text
                  key={i}
                  className="text-slate-500 text-[9px] w-10 text-center"
                >
                  {p.phase_label}
                </Text>
              ))}
            </View>
          </View>
        </View>

        {/* AUDIENCE */}
        <View className="mx-4 mt-4 bg-[#0f172a] rounded-2xl p-5 border border-slate-800 mb-8">
          <View className="flex-row items-center mb-4">
            <Ionicons name="trending-up-outline" size={16} color="#4ade80" />
            <Text className="text-white font-bold ml-2">
              Audience Predictions
            </Text>
          </View>

          <Svg viewBox="0 0 300 100" width="100%" height={120}>
            {weeklyPath && (
              <Path
                d={weeklyPath}
                stroke="#a855f7"
                strokeWidth="3"
                fill="none"
              />
            )}
          </Svg>

          <View className="flex-row justify-between mt-1">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <Text key={d} className="text-slate-600 text-[9px]">
                {d}
              </Text>
            ))}
          </View>

          <View className="mt-4 gap-y-3">
            <View className="flex-row items-center">
              <Ionicons name="people-outline" size={14} color="#fff" />
              <Text className="text-white ml-2">
                {audience.best_audience_age || "N/A"}
              </Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="time-outline" size={14} color="#fff" />
              <Text className="text-white ml-2">
                {audience.peak_posting_time || "N/A"}
              </Text>
            </View>
          </View>
        </View>

        {/* FOOTER */}
        <View className="px-4 pb-10">
          <TouchableOpacity activeOpacity={0.8}>
            <LinearGradient
              colors={["#6366f1", "#a855f7"]}
              className="py-4 rounded-full items-center"
              style={{ borderRadius: 100 }}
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
