import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';

const ActionButtons = ({ navigation }: any) => {
    return (
        <View style={styles.actionButtonsContainer}>
            <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('InviteEarn')}>
                <View style={styles.actionIconContainer}>
                    <MaterialIcons name="person-add" size={24} color="#333" />
                </View>
                <Text style={styles.actionButtonText}>Invite & Earn</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('RedeemPoints')}>
                <View style={styles.actionIconContainer}>
                    <MaterialIcons name="card-giftcard" size={24} color="#333" />
                </View>
                <Text style={styles.actionButtonText}>Redeem</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('HowToEarn')}>
                <View style={styles.actionIconContainer}>
                    <MaterialIcons name="trending-up" size={24} color="#333" />
                </View>
                <Text style={styles.actionButtonText}>How to Earn?</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    actionButtonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingHorizontal: 20,
    },
    actionButton: {
        alignItems: 'center',
        width: '30%',
    },
    actionIconContainer: {
        width: 80,
        height: 80,
        backgroundColor: 'rgba(139, 92, 246, 0.1)', // Light purple tint
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#AB8BFA',
    },
    actionButtonText: {
        fontSize: 12,
        color: '#333',
        textAlign: 'center',
        fontWeight: '500',
    },
});

export default ActionButtons;
