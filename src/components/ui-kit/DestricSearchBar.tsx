import React, { useState } from 'react';
import { View, TextInput, Text } from 'react-native';

interface DestricSearchBarProps {
  currentAreaName: string;
  onSearch: (query: string) => void;
}

export function DestricSearchBar({ currentAreaName, onSearch }: DestricSearchBarProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className="relative w-full">
      <View className="absolute z-10 left-4 top-0 bottom-0 flex items-center justify-center pointer-events-none">
        <Text className={isFocused ? 'text-violet-500' : 'text-zinc-500'}>🔍</Text>
      </View>
      <TextInput
        className={`
          w-full 
          pl-10 
          pr-20 
          py-3 
          bg-zinc-900 
          border 
          rounded-2xl 
          text-sm 
          text-zinc-50 
          ${isFocused ? 'border-violet-500' : 'border-zinc-800'}
        `}
        placeholder={`Search locally in ${currentAreaName}...`}
        placeholderTextColor="#52525b"
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={() => onSearch(query)}
        returnKeyType="search"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      <View className="absolute z-10 right-3 top-0 bottom-0 flex items-center justify-center">
        <View className="px-2 py-1 bg-zinc-800 rounded-full">
          <Text className="text-[10px] font-medium text-violet-500">
            Local First
          </Text>
        </View>
      </View>
    </View>
  );
}
