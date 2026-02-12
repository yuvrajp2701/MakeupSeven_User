import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';

const HistoryItem = ({ item }: { item: any }) => {
    const renderIcon = (item: any) => {
        return <MaterialIcons name={item.icon} size={24} color={item.iconColor} />;
    };

    return (
        <View style={styles.historyItem}>
            <View style={[styles.historyIcon, { backgroundColor: item.bgColor }]}>
                {renderIcon(item)}
            </View>
            <View style={styles.historyContent}>
                <Text style={styles.historyItemTitle}>{item.title}</Text>
                <Text style={styles.historyItemDate}>{item.date}</Text>
                {item.savedLabel && (
                    <View style={styles.savedBadge}>
                        <Text style={styles.savedBadgeText}>{item.savedLabel}</Text>
                    </View>
                )}
            </View>
            <View style={styles.historyPoints}>
                <View style={[
                    styles.pointsBadge,
                    item.points.startsWith('-') && styles.pointsBadgeRedeemed
                ]}>
                    <Text style={[
                        styles.pointsBadgeText,
                        item.points.startsWith('-') && styles.pointsBadgeTextRedeemed
                    ]}>{item.points}</Text>
                </View>
                <Text style={styles.pointsLabel}>Points</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    historyIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    historyContent: {
        flex: 1,
    },
    historyItemTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    historyItemDate: {
        fontSize: 12,
        color: '#888',
    },
    historyPoints: {
        alignItems: 'center',
    },
    pointsBadge: {
        backgroundColor: '#E8F5E9',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 4,
    },
    pointsBadgeText: {
        color: '#2E7D32',
        fontWeight: 'bold',
        fontSize: 14,
    },
    pointsLabel: {
        fontSize: 10,
        color: '#888',
    },
    savedBadge: {
        backgroundColor: '#E8F5E9',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        marginTop: 6,
        alignSelf: 'flex-start',
    },
    savedBadgeText: {
        color: '#2E7D32',
        fontSize: 10,
        fontWeight: '600',
    },
    pointsBadgeRedeemed: {
        backgroundColor: '#FFF0E6',
    },
    pointsBadgeTextRedeemed: {
        color: '#FF5722',
    },
});

export default HistoryItem;
