import React from 'react';
import { ScrollView, TouchableOpacity, Text, View } from 'react-native';
import { useEEGStore } from '../../lib/store';
import { useEEGStream } from '../../hooks/useEEGStream';
import { TelemetryChart } from '../../components/TelemetryChart';
import { EDFUploader } from '../../components/EDFUploader';
import { Activity, Zap, AlertTriangle, ShieldCheck } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';

export default function DashboardScreen() {
  const { status, setStatus, data, isPreSeizure, offlineChannels, activeChannelIndex, playbackRate, sensitivity } = useEEGStore();
  const { t } = useTranslation();
  useEEGStream();

  const currentChannelName = status === 'simulated' && offlineChannels.length > 0 
    ? offlineChannels[activeChannelIndex].channelName 
    : t('dashboard.liveChannel');

  return (
    <ScrollView 
      className="flex-1 bg-background p-4"
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      <View className="flex-row justify-between items-center mb-6">
        <View>
          <Text className="text-muted text-sm font-medium">{t('dashboard.monitor')}</Text>
          <Text className="text-white text-2xl font-bold">{t('dashboard.status')}</Text>
        </View>
        <View 
          className={`px-3 py-1 rounded-full flex-row items-center ${
            status === 'live' ? 'bg-primary/20' : status === 'simulated' ? 'bg-secondary/20' : 'bg-gray-800'
          }`}
        >
          <View className={`w-2 h-2 rounded-full mr-2 ${
            status === 'live' ? 'bg-primary animate-pulse' : status === 'simulated' ? 'bg-secondary' : 'bg-gray-500'
          }`} />
          <Text className={`text-xs font-bold uppercase ${
            status === 'live' ? 'text-primary' : status === 'simulated' ? 'text-secondary' : 'text-gray-500'
          }`}>
            {status}
          </Text>
        </View>
      </View>

      {/* Main Telemetry Card */}
      <View className={`bg-card p-4 rounded-3xl mb-0 border ${isPreSeizure ? 'border-danger' : 'border-gray-800'}`}>
        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-row items-center">
            <Activity size={20} color={isPreSeizure ? '#FF0055' : '#00E5FF'} />
            <Text className="text-white ml-2 font-semibold truncate max-w-[200px]">
              {currentChannelName}
            </Text>
          </View>
          
          <View className="flex-row items-center">
            {/* Sensitivity Controls */}
            <View className="flex-row items-center border border-gray-700/50 rounded-lg overflow-hidden mr-2">
              {[10, 20, 30].map(scale => (
                <TouchableOpacity 
                  key={scale} 
                  onPress={() => useEEGStore.getState().setSensitivity(scale)}
                  className={`px-2 py-1 ${sensitivity === scale ? 'bg-secondary' : 'bg-gray-800'}`}
                >
                  <Text className={`text-[10px] font-bold ${sensitivity === scale ? 'text-white' : 'text-gray-400'}`}>{scale}x</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Rate Controls */}
            <View className="flex-row items-center border border-gray-700/50 rounded-lg overflow-hidden">
              {[32, 64, 128].map(rate => (
                <TouchableOpacity 
                  key={rate} 
                  onPress={() => useEEGStore.getState().setPlaybackRate(rate)}
                  className={`px-2 py-1 ${playbackRate === rate ? 'bg-primary' : 'bg-gray-800'}`}
                >
                  <Text className={`text-[10px] font-bold ${playbackRate === rate ? 'text-black' : 'text-gray-400'}`}>{rate}Hz</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
        
        <TelemetryChart />

        {isPreSeizure && (
          <View className="mt-4 bg-danger/10 p-3 rounded-xl flex-row items-center border border-danger/30">
            <AlertTriangle size={18} color="#FF0055" />
            <Text className="text-danger ml-2 font-bold">{t('dashboard.highSensitivity')}</Text>
          </View>
        )}
      </View>

      <EDFUploader />

      {/* Quick Actions */}
      <View className="flex-row gap-4 mb-8">
        <TouchableOpacity 
          onPress={() => setStatus(status === 'live' ? 'disconnected' : 'live')}
          className={`flex-1 p-4 rounded-2xl items-center justify-center flex-row ${status === 'live' ? 'bg-gray-800' : 'bg-primary'}`}
        >
          <Zap size={20} color={status === 'live' ? '#8E96B5' : '#0A0E21'} />
          <Text className={`ml-2 font-bold ${status === 'live' ? 'text-muted' : 'text-background'}`}>
            {status === 'live' ? t('dashboard.stopStream') : t('dashboard.liveEeg')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => setStatus(status === 'simulated' ? 'disconnected' : 'simulated')}
          className={`flex-1 p-4 rounded-2xl items-center justify-center flex-row border ${status === 'simulated' ? 'bg-secondary' : 'border-secondary'}`}
        >
          <ShieldCheck size={20} color={status === 'simulated' ? '#FFF' : '#7C4DFF'} />
          <Text className={`ml-2 font-bold ${status === 'simulated' ? 'text-white' : 'text-secondary'}`}>
            {status === 'simulated' ? t('dashboard.runningSim') : t('dashboard.simulate')}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Metrics Grid */}
      <View className="flex-row flex-wrap gap-4">
        {[
          { label: 'Alpha', value: '12.4Hz', color: '#00E5FF' },
          { label: 'Beta', value: '18.2Hz', color: '#7C4DFF' },
          { label: 'Theta', value: '6.5Hz', color: '#00FF88' },
          { label: 'Delta', value: '2.1Hz', color: '#FFD600' },
        ].map((metric) => (
          <View key={metric.label} className="flex-1 min-w-[45%] bg-card p-4 rounded-2xl border border-gray-800">
            <Text className="text-muted text-xs mb-1">{metric.label}</Text>
            <Text className="text-white text-lg font-bold">{metric.value}</Text>
            <View className="h-1 w-full bg-gray-800 mt-2 rounded-full overflow-hidden">
               <View style={{ width: '40%', backgroundColor: metric.color }} className="h-full" />
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
