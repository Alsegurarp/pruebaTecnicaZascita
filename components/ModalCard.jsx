import React from 'react'
import {ScrollView, Pressable, Image, Modal, View, Text} from 'react-native'

function ModalCard({ selectedItem, setSelectedItem }) {
  return (
    <ScrollView style={{ 
            flex: 1, 
            backgroundColor: '#fff', 
            borderTopLeftRadius: 20, 
            borderTopRightRadius: 20, 
            marginTop: 40}}>
            <Image
              source={{ uri: selectedItem.image }}
              style={{ width: '100%', height: 300 }}
              resizeMode="contain"
            />
            <View style={{ padding: 24, gap: 12 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold' }}>{selectedItem.title}</Text>
              <View style={{display: 'flex', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center'}}>
                <Text style={{ color: '#E1C16E', fontWeight: 'bold', fontSize: 24 }}>
                    ${selectedItem.price}
                </Text>
                <Text style={{ color: '#6b7280' }}>
                    ⭐ {selectedItem.rating.rate} ({selectedItem.rating.count} reviews)
                </Text>
              </View>
              <Text style={{ color: '#6b7280', textTransform: 'capitalize' }}>
                {selectedItem.category}
              </Text>
              <Text style={{ fontSize: 15, lineHeight: 22, color: '#374151' }}>
                {selectedItem.description}
              </Text>
            </View>
            <Pressable
              onPress={() => setSelectedItem(null)}
              style={{
                margin: 24,
                backgroundColor: '#000',
                padding: 16,
                borderRadius: 12,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Close</Text>
            </Pressable>
          </ScrollView>
  )
}

export default ModalCard