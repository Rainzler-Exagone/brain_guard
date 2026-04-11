import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Buffer } from 'buffer';
import { FileUp, FileAudio, Play } from 'lucide-react-native';
import { useEEGStore } from '../lib/store';
import { parseEDF } from '../lib/edfParser';
import { useTranslation } from 'react-i18next';

export function EDFUploader() {
  const { setStatus, loadParsedFile, clearParsedFile, offlineChannels, activeChannelIndex, setActiveChannelIndex } = useEEGStore();
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const { t } = useTranslation();

  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        setSelectedFile(file.name);
        setIsExtracting(true);

        try {
          const response = await fetch(file.uri);
          const arrayBuffer = await response.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);

          const channels = parseEDF(buffer);

          loadParsedFile(channels);
          setStatus('simulated');
        } catch (parseError) {
          console.error("Failed to parse EDF:", parseError);
          alert("Could not parse this EDF file. Ensure it is a valid format and small enough for mobile parsing.");
          setSelectedFile(null);
        } finally {
          setIsExtracting(false);
        }
      }
    } catch (error) {
      console.warn('Error picking document', error);
      setIsExtracting(false);
    }
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    clearParsedFile();
  };

  return (
    <View className="bg-card p-5 rounded-3xl border border-gray-800 mb-6 mt-2">
      <View className="flex-row items-center mb-4">
        <FileAudio size={20} color="#7C4DFF" />
        <Text className="text-white font-bold ml-2">{t('dashboard.offlinePlayback')}</Text>
      </View>
      
      {isExtracting ? (
        <View className="bg-gray-800 border border-dashed border-gray-600 rounded-2xl p-6 items-center justify-center">
            <ActivityIndicator size="large" color="#00E5FF" />
            <Text className="text-primary font-bold mt-3">{t('dashboard.extracting')}</Text>
        </View>
      ) : selectedFile ? (
        <View className="bg-secondary/20 p-4 rounded-xl border border-secondary/30">
            <View className="flex-row justify-between items-center mb-4">
              <View className="flex-1">
                  <Text className="text-secondary font-bold text-xs uppercase mb-1">{t('dashboard.loadedFile')}</Text>
                  <Text className="text-white font-medium truncate">{selectedFile}</Text>
              </View>
              <View className="flex-row items-center ml-2">
                <TouchableOpacity 
                    onPress={handleClearFile}
                    className="bg-gray-800 w-10 h-10 rounded-full items-center justify-center mr-2 border border-gray-600"
                >
                    <Text className="text-gray-400 font-bold text-lg leading-6 block text-center mt-[-2px]">×</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    onPress={() => setStatus('simulated')}
                    className="bg-secondary w-10 h-10 rounded-full items-center justify-center"
                >
                    <Play size={16} color="#FFF" />
                </TouchableOpacity>
              </View>
            </View>
            
            {offlineChannels.length > 0 && (
              <View>
                <Text className="text-muted text-xs font-semibold mb-2">{t('dashboard.selectChannel')}</Text>
                <View className="flex-row flex-wrap gap-2">
                  {offlineChannels.map((ch, idx) => (
                    <TouchableOpacity 
                      key={idx}
                      onPress={() => setActiveChannelIndex(idx)}
                      className={`px-3 py-1 rounded-full border ${idx === activeChannelIndex ? 'bg-primary border-primary' : 'border-gray-600 bg-gray-800'}`}
                    >
                      <Text className={idx === activeChannelIndex ? 'text-black font-bold text-xs' : 'text-gray-400 text-xs'}>
                        {ch.channelName}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
        </View>
      ) : (
        <TouchableOpacity 
          onPress={handlePickDocument}
          className="bg-gray-800 border border-dashed border-gray-600 rounded-2xl p-6 items-center justify-center"
        >
          <FileUp size={32} color="#8E96B5" />
          <Text className="text-white font-bold mt-3">{t('dashboard.uploadFile')}</Text>
          <Text className="text-muted text-xs mt-1 text-center">{t('dashboard.uploadSubtext')}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
