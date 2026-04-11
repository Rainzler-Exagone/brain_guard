import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Linking, Alert } from 'react-native';
import { User, Shield, Phone, Map, Calendar, Settings, Bell, HelpCircle, Globe, Trash, Moon } from 'lucide-react-native';
import { useEEGStore } from '../../lib/store';
import { useTranslation } from 'react-i18next';

export default function ProfileScreen() {
  const { emergencyContacts, removeEmergencyContact, addEmergencyContact, language, setLanguage, theme, setTheme } = useEEGStore();
  const { t } = useTranslation();
  
  const [isAddingContact, setIsAddingContact] = useState(false);
  const [newContactName, setNewContactName] = useState('');
  const [newContactRole, setNewContactRole] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');

  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone}`).catch(err => {
      console.error('Error calling: ', err);
      Alert.alert("Error", "Unable to open dialer.");
    });
  };

  const submitContact = () => {
    if (newContactName && newContactPhone) {
      addEmergencyContact({
        name: newContactName,
        role: newContactRole || 'Emergency Contact',
        phone: newContactPhone
      });
      setIsAddingContact(false);
      setNewContactName('');
      setNewContactRole('');
      setNewContactPhone('');
    } else {
      Alert.alert("Missing Fields", "Please enter at least a name and phone number.");
    }
  };

  return (
    <ScrollView className="flex-1 bg-background p-6">
      <View className="items-center mb-10">
        <View className="w-24 h-24 rounded-full bg-card items-center justify-center border-2 border-primary overflow-hidden">
           <User size={40} color="#00E5FF" />
        </View>
        <Text className="text-white text-2xl font-bold mt-4">{t('profile.title')}</Text>
        <Text className="text-muted font-medium">{t('profile.patientId')}</Text>
      </View>

      <View className="mb-8">
        <Text className="text-white text-lg font-bold mb-4">{t('profile.emergencyCircle')}</Text>
        <View className="bg-card rounded-3xl p-4 border border-gray-800">
          {emergencyContacts.map((contact, i) => (
            <View key={contact.phone} className={`flex-row items-center justify-between py-4 ${i !== emergencyContacts.length - 1 ? 'border-b border-gray-800' : ''}`}>
               <View className="flex-1">
                 <Text className="text-white font-bold">{contact.name}</Text>
                 <Text className="text-muted text-xs uppercase tracking-widest">{contact.role}</Text>
               </View>
               <TouchableOpacity onPress={() => removeEmergencyContact(contact.phone)} className="bg-danger/20 p-2 rounded-full mr-2">
                 <Trash size={18} color="#FF0055" />
               </TouchableOpacity>
               <TouchableOpacity onPress={() => handleCall(contact.phone)} className="bg-primary/20 p-2 rounded-full">
                 <Phone size={18} color="#00E5FF" />
               </TouchableOpacity>
            </View>
          ))}
          
          {isAddingContact ? (
            <View className="mt-4 border-t border-gray-800 pt-4">
              <TextInput 
                placeholder={t('profile.namePlaceholder')}
                placeholderTextColor="#666"
                value={newContactName}
                onChangeText={setNewContactName}
                className="bg-gray-800 text-white rounded-lg p-3 mb-2"
              />
              <TextInput 
                placeholder={t('profile.rolePlaceholder')}
                placeholderTextColor="#666"
                value={newContactRole}
                onChangeText={setNewContactRole}
                className="bg-gray-800 text-white rounded-lg p-3 mb-2"
              />
              <TextInput 
                placeholder={t('profile.phonePlaceholder')}
                placeholderTextColor="#666"
                value={newContactPhone}
                onChangeText={setNewContactPhone}
                keyboardType="phone-pad"
                className="bg-gray-800 text-white rounded-lg p-3 mb-4"
              />
              <View className="flex-row justify-end space-x-2">
                <TouchableOpacity onPress={() => setIsAddingContact(false)} className="px-4 py-2">
                  <Text className="text-muted">{t('profile.cancel')}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={submitContact} className="bg-primary px-6 py-2 rounded-lg ml-2">
                  <Text className="text-black font-bold">{t('profile.add')}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity onPress={() => setIsAddingContact(true)} className="items-center justify-center py-4 border-t border-gray-800 mt-2">
                <Text className="text-primary font-bold">{t('profile.addContact')}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View className="mb-8">
        <Text className="text-white text-lg font-bold mb-4">{t('profile.medicalDetails')}</Text>
        <View className="bg-card rounded-3xl p-4 border border-gray-800 gap-6">
           <View className="flex-row items-center">
             <View className="bg-gray-800 p-2 rounded-xl mr-4">
               <Shield size={20} color="#7C4DFF" />
             </View>
             <View>
               <Text className="text-muted text-xs">{t('profile.diagnosis')}</Text>
               <Text className="text-white font-medium">{t('profile.diagnosisValue')}</Text>
             </View>
           </View>

           <View className="flex-row items-center">
             <View className="bg-gray-800 p-2 rounded-xl mr-4">
               <Calendar size={20} color="#00FF88" />
             </View>
             <View>
               <Text className="text-muted text-xs">{t('profile.lastEvent')}</Text>
               <Text className="text-white font-medium">March 14, 2026</Text>
             </View>
           </View>
        </View>
      </View>

      <View className="bg-card rounded-3xl mb-12 border border-gray-800 overflow-hidden">
        
        {/* Language Selection Setting */}
        <View className="border-b border-gray-800 p-4">
          <View className="flex-row items-center mb-3">
             <Globe size={20} color="#8E96B5" />
             <Text className="text-white ml-4 flex-1">{t('profile.language')}</Text>
          </View>
          <View className="flex-row space-x-2 pl-9">
            <TouchableOpacity onPress={() => setLanguage('en')} className={`px-3 py-1 rounded-full ${language === 'en' ? 'bg-primary' : 'bg-gray-800'}`}>
              <Text className={`text-xs font-bold ${language === 'en' ? 'text-black' : 'text-white'}`}>English</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setLanguage('fr')} className={`px-3 py-1 rounded-full ml-2 ${language === 'fr' ? 'bg-primary' : 'bg-gray-800'}`}>
              <Text className={`text-xs font-bold ${language === 'fr' ? 'text-black' : 'text-white'}`}>Français</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setLanguage('ar')} className={`px-3 py-1 rounded-full ml-2 ${language === 'ar' ? 'bg-primary' : 'bg-gray-800'}`}>
              <Text className={`text-xs font-bold ${language === 'ar' ? 'text-black' : 'text-white'}`}>العربية</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Theme Selection Setting */}
        <View className="border-b border-gray-800 p-4">
          <View className="flex-row items-center mb-3">
             <Moon size={20} color="#8E96B5" />
             <Text className="text-white ml-4 flex-1">Appearance</Text>
          </View>
          <View className="flex-row space-x-2 pl-9">
            <TouchableOpacity onPress={() => setTheme('system')} className={`px-3 py-1 rounded-full ${theme === 'system' ? 'bg-primary' : 'bg-gray-800'}`}>
              <Text className={`text-xs font-bold ${theme === 'system' ? 'text-black' : 'text-white'}`}>Auto</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setTheme('light')} className={`px-3 py-1 rounded-full ml-2 ${theme === 'light' ? 'bg-primary' : 'bg-gray-800'}`}>
              <Text className={`text-xs font-bold ${theme === 'light' ? 'text-black' : 'text-white'}`}>Light</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setTheme('dark')} className={`px-3 py-1 rounded-full ml-2 ${theme === 'dark' ? 'bg-primary' : 'bg-gray-800'}`}>
              <Text className={`text-xs font-bold ${theme === 'dark' ? 'text-black' : 'text-white'}`}>Dark</Text>
            </TouchableOpacity>
          </View>
        </View>

        {[
          { icon: <Settings size={20} color="#8E96B5" />, label: t('profile.appSettings') },
          { icon: <Bell size={20} color="#8E96B5" />, label: t('profile.notificationSettings') },
          { icon: <HelpCircle size={20} color="#8E96B5" />, label: t('profile.support') },
        ].map((item, i) => (
           <TouchableOpacity key={item.label} className={`flex-row items-center p-4 ${i === 2 ? '' : 'border-b border-gray-800'}`}>
             {item.icon}
             <Text className="text-white ml-4 flex-1">{item.label}</Text>
             <Text className="text-muted">→</Text>
           </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
