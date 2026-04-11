import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { Siren, MapPin, Phone, ShieldAlert, X } from 'lucide-react-native';

export default function EmergencyScreen() {
  const [isActivating, setIsActivating] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [broadcastActive, setBroadcastActive] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActivating && countdown > 0) {
      timer = setInterval(() => setCountdown(c => c - 1), 1000);
    } else if (isActivating && countdown === 0) {
      setBroadcastActive(true);
      setIsActivating(false);
    }
    return () => clearInterval(timer);
  }, [isActivating, countdown]);

  const reset = () => {
    setIsActivating(false);
    setCountdown(5);
    setBroadcastActive(false);
  };

  return (
    <View className="flex-1 bg-background p-6 items-center justify-center">
      {!broadcastActive ? (
        <>
          <View className="items-center mb-12">
            <View className={`w-64 h-64 rounded-full items-center justify-center border-4 ${isActivating ? 'border-danger animate-pulse' : 'border-gray-800'}`}>
              <TouchableOpacity 
                activeOpacity={0.8}
                onLongPress={() => setIsActivating(true)}
                className={`w-56 h-56 rounded-full items-center justify-center ${isActivating ? 'bg-danger' : 'bg-danger/20'}`}
              >
                {isActivating ? (
                  <Text className="text-white text-6xl font-bold">{countdown}</Text>
                ) : (
                  <Siren size={80} color="#FF0055" />
                )}
              </TouchableOpacity>
            </View>
            <Text className="text-white text-2xl font-bold mt-8">
              {isActivating ? 'HOLD TO CANCEL' : 'LONG PRESS FOR SOS'}
            </Text>
            <Text className="text-muted text-center mt-2 px-8">
              This will notify your caregivers and neurologist with your live location.
            </Text>
          </View>

          <View className="w-full bg-card p-4 rounded-2xl border border-gray-800">
            <View className="flex-row items-center mb-3">
              <MapPin size={18} color="#00E5FF" />
              <Text className="text-white ml-2 font-semibold">Live Location Sharing</Text>
            </View>
            <Text className="text-muted text-sm">Active: 124 Medical Plaza, Suite 400</Text>
          </View>
        </>
      ) : (
        <View className="w-full items-center">
          <View className="bg-danger/20 p-6 rounded-full mb-8">
             <ShieldAlert size={100} color="#FF0055" />
          </View>
          <Text className="text-white text-3xl font-bold mb-2 text-center">EMERGENCY BROADCAST ACTIVE</Text>
          <Text className="text-danger font-bold mb-8 uppercase tracking-widest">Help is on the way</Text>
          
          <View className="w-full bg-card p-6 rounded-3xl border border-danger/30 mb-8">
            <Text className="text-white font-bold mb-4">Notifications Sent To:</Text>
            <View className="gap-3">
              {['Dr. Sarah Smith (Neurologist)', 'John Doe (Caregiver)', 'Emergency Services'].map((contact) => (
                <View key={contact} className="flex-row items-center justify-between">
                  <Text className="text-muted">{contact}</Text>
                  <Text className="text-success text-xs font-bold">DELIVERED</Text>
                </View>
              ))}
            </View>
          </View>

          <TouchableOpacity 
            onPress={reset}
            className="bg-gray-800 px-8 py-4 rounded-full flex-row items-center"
          >
            <X size={20} color="#FFF" />
            <Text className="text-white font-bold ml-2">CANCEL ALARM</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
