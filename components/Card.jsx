import React from 'react'
import {TouchableOpacity, View, Image, Text} from 'react-native'

function Card({ item, cardWidth, setSelectedItem }) {
    return (
    <TouchableOpacity
        onPress={() => setSelectedItem(item)}
        style={{ width: cardWidth }}
        >
        <View style={{
            backgroundColor: '#f3f4f6',
            borderRadius: 16,
            padding: 6,
            gap: 4,
        }}>
            <Image
            source={{ uri: item.image }}
            style={{ width: '100%', height: 130 }}
            resizeMode="contain"
            />
            <Text style={{ fontWeight: '600', fontSize: 14 }} numberOfLines={2}>
            {item.title.length > 22 ? item.title.slice(0, 22) + '...' : item.title}
            </Text>
            <View style={{display: 'flex', flexDirection: 'row', justifyContent: 'space-around'}}>
            <Text style={{ color: '#6b7280', fontSize: 13 }}>
                ⭐ {item.rating.rate}
            </Text>
            <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
                ${item.price}
            </Text>
            </View>
        </View>
        </TouchableOpacity>
    )
}

export default Card