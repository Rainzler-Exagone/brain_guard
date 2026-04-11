import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Calendar, BarChart3, Clock, AlertCircle, Info } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const ActivityHeatmap = () => {
    // 24 hours x 7 days mock data (Simplified to a single row for 24 hours)
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const riskLevels = [0, 0, 1, 0, 0, 0, 2, 3, 1, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1, 0, 0, 0];
    
    const getLevelClass = (level: number) => {
        if (level === 0) return 'bg-gray-800'; // Safe
        if (level === 1) return 'bg-success'; // Low
        if (level === 2) return 'bg-warning'; // Elevated
        return 'bg-danger'; // Critical
    };

    return (
        <View className="flex-row flex-wrap gap-2">
            {riskLevels.map((level, i) => (
                <View 
                    key={i} 
                    style={{ width: (width - 64) / 6, height: 40 }} 
                    className={`rounded-lg items-center justify-center ${getLevelClass(level)}`}
                >
                    <Text className="text-[10px] text-white font-bold">{i}h</Text>
                </View>
            ))}
        </View>
    );
};

export default function HubScreen() {
  return (
    <ScrollView className="flex-1 bg-background p-6">
      <View className="mb-8 flex-row justify-between items-end">
        <View>
          <Text className="text-muted text-sm font-medium">ACTIVITY ANALYSIS</Text>
          <Text className="text-white text-3xl font-bold">EEG Insights</Text>
        </View>
        <TouchableOpacity className="bg-card p-2 rounded-xl border border-gray-800">
           <Calendar size={20} color="#00E5FF" />
        </TouchableOpacity>
      </View>

      <View className="bg-card p-6 rounded-3xl border border-gray-800 mb-8">
        <View className="flex-row items-center justify-between mb-6">
          <View className="flex-row items-center">
            <Clock size={18} color="#8E96B5" />
            <Text className="text-white ml-2 font-bold">24-Hour Risk Map</Text>
          </View>
          <View className="bg-danger/20 px-2 py-1 rounded-md border border-danger/30">
            <Text className="text-danger text-[10px] font-bold">TRENDING UP</Text>
          </View>
        </View>

        <ActivityHeatmap />

        <View className="mt-6 flex-row justify-between pt-6 border-t border-gray-800">
            <View className="items-center">
                <Text className="text-muted text-[10px] mb-1">TOTAL EVENTS</Text>
                <Text className="text-white font-bold">3 Detected</Text>
            </View>
            <View className="items-center">
                <Text className="text-muted text-[10px] mb-1">STABILITY</Text>
                <Text className="text-success font-bold">Stable</Text>
            </View>
            <View className="items-center">
                <Text className="text-muted text-[10px] mb-1">AVG. RISK</Text>
                <Text className="text-warning font-bold">Moderate</Text>
            </View>
        </View>
      </View>

      <View className="mb-8">
        <Text className="text-white text-lg font-bold mb-4">SIGNAL STRENGTH HISTORICAL</Text>
        <View className="bg-card p-6 rounded-3xl border border-gray-800 h-48 items-center justify-center">
           <BarChart3 size={40} color="#1C2442" />
           <Text className="text-muted text-xs mt-2">Historical Graph Loaded (Mock)</Text>
           {/* In a real app, I'd put another Skia component here */}
        </View>
      </View>

      <View className="bg-primary/10 p-6 rounded-3xl border border-primary/30 mb-8 flex-row items-start">
         <Info size={24} color="#00E5FF" />
         <View className="ml-4 flex-1">
            <Text className="text-primary font-bold mb-1">Neurologist Note</Text>
            <Text className="text-muted text-sm leading-5">
              "We've noticed increased activity during the early morning hours (6am-8am). Consider adjusting medication timing."
            </Text>
         </View>
      </View>
    </ScrollView>
  );
}
