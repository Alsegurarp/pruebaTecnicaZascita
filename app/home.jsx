import { useState, useCallback, useMemo } from 'react';
import { Text, View, FlatList, ActivityIndicator, Image, Modal, TouchableOpacity, ScrollView, Pressable, TextInput, useWindowDimensions } from 'react-native';
import { useFocusEffect, Stack } from 'expo-router';
import { getElements } from '../services/apiGetElements';
import ModalCard from '../components/ModalCard';
import Card from '../components/Card';

export default function HomeScreen() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [query, setQuery] = useState('');
  const { width } = useWindowDimensions();
  const cardWidth = width * 0.8;
  // extraer valores relativos, sacar el width del dispositivo y el 80% de ese width es el tamano del card

  const filteredData = useMemo(
    () => data.filter((item) => item.title.toLowerCase().includes(query.toLowerCase())),
    [data, query]
  );

  useFocusEffect(
    useCallback(() => {
      async function load() {
        try {
          const result = await getElements();
          setData(result);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      }
      load();
    }, [])
  );

  if (loading) return <ActivityIndicator size="large" className="flex-1" />;
  if (error) return <Text className="flex-1 text-center text-red-500">{error}</Text>;

  return (
    <>
      <Stack.Screen
        options={{
          headerBackVisible: false,
          gestureEnabled: false,
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerStyle: { backgroundColor: '#ffffff' },
          headerTitle: () => (
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderWidth: 1.5,
              borderColor: '#d1d5db',
              borderRadius: 50,
              paddingHorizontal: 20,
              paddingVertical: 6,
              width: 280,
              gap: 8,
              backgroundColor: '#fff',
            }}>
              <Text style={{ fontSize: 16, color: '#6b7280' }}>🔍</Text>
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Look for your favorite clothes"
                placeholderTextColor="#9ca3af"
                style={{ flex: 1, fontSize: 14, color: '#111' }}
              />
            </View>
          ),
        }}
      />
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 12, paddingVertical: 12, alignItems: 'center' }}
        renderItem={({ item }) => (
          <Card item={item} cardWidth={cardWidth} setSelectedItem={setSelectedItem} />
        )}
      />

      <Modal
        visible={!!selectedItem}
        animationType="slide"
        onRequestClose={() => setSelectedItem(null)}
      >
        {selectedItem && (
          <ModalCard selectedItem={selectedItem} setSelectedItem={setSelectedItem} />
        )}
      </Modal>
    </>
  );
}