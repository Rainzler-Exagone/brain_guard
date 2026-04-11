import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import { Brain } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function MockSplashScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Elegant fade and scale in animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 10,
        useNativeDriver: true,
      })
    ]).start();

    // Navigate to the main dashboard after 2.5 seconds
    const timer = setTimeout(() => {
      // Fade out before navigating
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        router.replace('/(tabs)');
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, [router, fadeAnim, scaleAnim]);

  return (
    <View className="flex-1 bg-background items-center justify-center">
      <Animated.View 
        className="items-center justify-center p-8 rounded-[40px] bg-card border border-primary/20 shadow-lg shadow-primary/20"
        style={{ 
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }]
        }}
      >
        <Brain size={80} color="#00E5FF" strokeWidth={1.5} />
        <Text className="text-white text-5xl font-bold mt-6 tracking-[0.2em]">BRAINPAL</Text>
        <Text className="text-primary tracking-[0.4em] text-[10px] mt-3 uppercase font-semibold">Brain Telemetry System</Text>
      </Animated.View>
    </View>
  );
}
