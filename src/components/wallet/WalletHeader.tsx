import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import LinearGradient from 'react-native-linear-gradient';

const WalletHeader = () => {
    return (
        <View style={styles.headerContainer}>
            <View style={styles.headerTop}>
            </View>

            <View style={styles.pointsContainer}>
                <Text style={styles.walletTitle}>My Points Wallet</Text>
                <View style={styles.pointsValueContainer}>
                    <View style={styles.starIconContainer}>
                        <MaterialIcons name="auto-awesome" size={24} color="#FFF" />
                    </View>
                    <Text style={styles.pointsText}>1250</Text>
                </View>
                <Text style={styles.pointsAvailableText}>Points Available</Text>
            </View>

            <View style={styles.cashValueCard}>
                <LinearGradient
                    colors={['#8B5CF6', '#7C3AED']}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                    style={styles.cashValueGradient}
                >
                    <Text style={styles.cashValueText}>≈ ₹125 cash value</Text>
                    <Text style={styles.cashValueSubText}>(100 Points = ₹10)</Text>
                </LinearGradient>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        backgroundColor: '#F3EAFF',
        paddingBottom: 20,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
    },
    headerTop: {
        height: 20,
    },
    pointsContainer: {
        alignItems: 'center',
        marginTop: 10,
    },
    walletTitle: {
        fontSize: 14,
        color: '#8B5CF6',
        fontWeight: '600',
        marginBottom: 10,
    },
    pointsValueContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    starIconContainer: {
        backgroundColor: '#8B5CF6',
        borderRadius: 12,
        padding: 6,
        marginRight: 10,
        elevation: 5,
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    pointsText: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#8B5CF6',
    },
    pointsAvailableText: {
        fontSize: 16,
        color: '#8B5CF6',
        fontWeight: '600',
        marginBottom: 20,
    },
    cashValueCard: {
        marginHorizontal: 80,
        marginBottom: 25,
        borderRadius: 15,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    cashValueGradient: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    cashValueText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    cashValueSubText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
        marginTop: 2,
    },
});

export default WalletHeader;
