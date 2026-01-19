import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { useI18n } from '@/providers/i18nProvider';
import CountryFlag from 'react-native-country-flag';
import {LANGUAGE_LIST} from '@/hooks/languages.helper';
export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  const [modalVisible, setModalVisible] = useState(false);

  const currentLanguage = LANGUAGE_LIST.find(lang => lang.code === locale) || LANGUAGE_LIST[0];

  const handleSelectLanguage = (code: string) => {
    setLocale(code);
    setModalVisible(false);
  };

  return (
    <>
      {/* Trigger Button */}
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        className="flex flex-row items-center gap-2 rounded-lg border border-ds-border bg-ds-bgMain px-3 py-2"
      >
        <CountryFlag isoCode={currentLanguage.flag} size={16} />
        <Text className="text-xs font-semibold text-ds-textSecondary">
          {currentLanguage.code.toUpperCase()}
        </Text>
        <Text className="text-xs text-ds-textSecondary">▼</Text>
      </TouchableOpacity>

      {/* Language Selection Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
          className="flex-1 bg-black/50 justify-center items-center"
        >
          <View
            className="bg-ds-bgMain rounded-2xl w-[90%] max-w-md border border-ds-border"
            onStartShouldSetResponder={() => true}
          >
            {/* Header */}
            <View className="border-b border-ds-border px-4 py-3">
              <Text className="text-base font-semibold text-ds-textPrimary">
                Select Language
              </Text>
            </View>

            {/* Language List */}
            <ScrollView className="max-h-[400px]">
              {LANGUAGE_LIST.map((language) => (
                <TouchableOpacity
                  key={language.code}
                  onPress={() => handleSelectLanguage(language.code)}
                  className={`flex flex-row items-center gap-3 px-4 py-3 border-b border-ds-border/50 ${
                    locale === language.code ? 'bg-ds-border/30' : ''
                  }`}
                >
                  <CountryFlag isoCode={language.flag} size={24} />
                  <Text className="flex-1 text-sm text-ds-textPrimary font-medium">
                    {language.name}
                  </Text>
                  {locale === language.code && (
                    <Text className="text-green-500 text-lg">✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Close Button */}
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              className="px-4 py-3 border-t border-ds-border"
            >
              <Text className="text-center text-sm font-semibold text-ds-textSecondary">
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}