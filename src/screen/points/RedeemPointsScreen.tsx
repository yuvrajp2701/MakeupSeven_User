import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, StatusBar, Image, Modal } from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import LinearGradient from 'react-native-linear-gradient';

const RedeemPointsScreen = ({ navigation }: any) => {
    const availablePoints = 1250;
    const [modalVisible, setModalVisible] = React.useState(false);
    const [selectedReward, setSelectedReward] = React.useState<any>(null);

    const handleRedeemPress = (item: any) => {
        setSelectedReward(item);
        setModalVisible(true);
    };

    const rewardsData = [
        {
            id: '1',
            title: 'Booking Discount - ₹50',
            description: 'Get ₹50 off on any booking',
            pointsRequired: 500,
            isLocked: false,
            icon: 'card-giftcard',
            iconBg: '#E0F2F1', // Light Teal
            iconColor: '#009688', // Teal
            pointsTagColor: '#00C853', // Green
        },
        {
            id: '2',
            title: 'Booking Discount - ₹100',
            description: 'Get ₹100 off on any booking',
            pointsRequired: 1000,
            isLocked: false,
            icon: 'card-giftcard',
            iconBg: '#F3E5F5', // Light Purple
            iconColor: '#8B5CF6', // Purple
            pointsTagColor: '#8B5CF6', // Purple
        },
        {
            id: '3',
            title: 'Bridal Package - ₹200 Off',
            description: '₹200 discount on bridal packages',
            pointsRequired: 2000, // Assuming 2000 based on "Need 750 more" (1250+750)
            isLocked: true,
            icon: 'star-border',
            iconBg: '#FFF8E1', // Light Orange
            iconColor: '#FFB300', // Orange
        },
        {
            id: '4',
            title: 'Combo Discount - ₹150 Off',
            description: '₹150 off on combo bookings',
            pointsRequired: 1500, // Assuming 1500 based on "Need 250 more" (1250+250)
            isLocked: true,
            icon: 'card-giftcard',
            iconBg: '#FFEBEE', // Light Red
            iconColor: '#E57373', // Red
        },
    ];

    const renderRewardItem = (item: any) => {
        const pointsNeeded = item.pointsRequired - availablePoints;

        return (
            <View key={item.id} style={styles.rewardCard}>
                <View style={styles.rewardHeader}>
                    <View style={[styles.rewardIconContainer, { backgroundColor: item.iconBg }]}>
                        <MaterialIcons name={item.icon} size={28} color={item.iconColor} />
                    </View>
                    <View style={styles.rewardInfo}>
                        <Text style={styles.rewardTitle}>{item.title}</Text>
                        <Text style={styles.rewardDesc}>{item.description}</Text>
                    </View>
                    {item.isLocked && (
                        <MaterialIcons name="lock-outline" size={20} color="#BDBDBD" />
                    )}
                </View>

                <View style={styles.rewardActions}>
                    {item.isLocked ? (
                        <>
                            <View style={styles.needMoreTag}>
                                <MaterialIcons name="error-outline" size={16} color="#FF9800" style={{ marginRight: 4 }} />
                                <Text style={styles.needMoreText}>Need {pointsNeeded} more</Text>
                            </View>
                            <TouchableOpacity style={styles.lockedButton} disabled>
                                <Text style={styles.lockedButtonText}>Locked</Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        <>
                            <View style={[styles.pointsTag, { backgroundColor: item.pointsTagColor }]}>
                                <Text style={styles.pointsTagText}>{item.pointsRequired} Points</Text>
                            </View>
                            <TouchableOpacity style={styles.redeemButton} onPress={() => handleRedeemPress(item)}>
                                <Text style={styles.redeemButtonText}>Redeem</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F3EAFF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialIcons name="arrow-back" size={24} color="#5E35B1" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Redeem your points</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Top Card */}
                <View style={styles.topCard}>
                    <View>
                        <Text style={styles.topCardLabel}>Available Points</Text>
                        <Text style={styles.topCardPoints}>{availablePoints}</Text>
                        <Text style={styles.topCardValue}>≈ ₹125 cash value</Text>
                    </View>
                    <LinearGradient
                        colors={['#8B5CF6', '#7C3AED']}
                        style={styles.conversionBox}
                    >
                        <Text style={styles.conversionTitle}>Conversion</Text>
                        <Text style={styles.conversionSub}>100 pts = ₹10</Text>
                    </LinearGradient>
                </View>

                {/* Available Rewards Header */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Available Rewards</Text>
                    <View style={styles.unlockedBadge}>
                        <Text style={styles.unlockedBadgeText}>2 unlocked</Text>
                    </View>
                </View>


                {/* Rewards List */}
                {rewardsData.map(renderRewardItem)}

            </ScrollView>

            {/* Confirmation Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <View style={styles.modalIconContainer}>
                            <LinearGradient
                                colors={['#8B5CF6', '#7C3AED']}
                                style={styles.modalIconGradient}
                            >
                                <MaterialIcons name="card-giftcard" size={40} color="#fff" />
                            </LinearGradient>
                        </View>

                        <Text style={styles.modalTitle}>Confirm Redemption</Text>
                        <Text style={styles.modalSubTitle}>{selectedReward?.title}</Text>

                        <View style={styles.calcContainer}>
                            <View style={styles.calcRow}>
                                <Text style={styles.calcLabel}>Points Required</Text>
                                <Text style={styles.calcValue}>{selectedReward?.pointsRequired}</Text>
                            </View>
                            <View style={styles.calcRow}>
                                <Text style={styles.calcLabel}>Current Balance</Text>
                                <Text style={styles.calcValue}>{availablePoints}</Text>
                            </View>
                            <View style={styles.calcDivider} />
                            <View style={styles.calcRow}>
                                <Text style={styles.calcLabelBold}>Remaining Points</Text>
                                <Text style={styles.calcValueBold}>{availablePoints - (selectedReward?.pointsRequired || 0)}</Text>
                            </View>
                        </View>

                        <View style={styles.modalActions}>
                            <TouchableOpacity style={styles.modalCancelButton} onPress={() => setModalVisible(false)}>
                                <Text style={styles.modalCancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.modalRedeemButton} onPress={() => setModalVisible(false)}>
                                <LinearGradient
                                    colors={['#8B5CF6', '#7C3AED']}
                                    style={styles.modalGradientButton}
                                >
                                    <Text style={styles.modalRedeemText}>Redeem Now</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#F3EAFF',
    },
    backButton: {
        width: 40,
        height: 40,
        backgroundColor: '#fff',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#8B5CF6',
        marginLeft: 20,
    },
    scrollContent: {
        padding: 20,
    },
    topCard: {
        backgroundColor: '#EADDFF',
        borderRadius: 24,
        padding: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
        borderWidth: 1,
        borderColor: '#D1C4E9',
    },
    topCardLabel: {
        fontSize: 14,
        color: '#5E35B1',
        fontWeight: '600',
        marginBottom: 4,
    },
    topCardPoints: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#673AB7',
        lineHeight: 56,
    },
    topCardValue: {
        fontSize: 14,
        color: '#7E57C2',
        fontWeight: '500',
    },
    conversionBox: {
        borderRadius: 16,
        paddingVertical: 15,
        paddingHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
        shadowColor: '#673AB7',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    conversionTitle: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '500',
        marginBottom: 2,
    },
    conversionSub: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 10,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    unlockedBadge: {
        backgroundColor: '#F3E5F5',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    unlockedBadgeText: {
        fontSize: 12,
        color: '#8B5CF6',
        fontWeight: '600',
    },
    rewardCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#F0F0F0',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    rewardHeader: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    rewardIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    rewardInfo: {
        flex: 1,
        justifyContent: 'center',
    },
    rewardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    rewardDesc: {
        fontSize: 12,
        color: '#757575',
    },
    rewardActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    pointsTag: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
        marginRight: 12,
    },
    pointsTagText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    redeemButton: {
        backgroundColor: '#8B5CF6',
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 12,
    },
    redeemButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    needMoreTag: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: '#FFF3E0',
        marginRight: 12,
    },
    needMoreText: {
        color: '#E65100',
        fontSize: 12,
        fontWeight: '500',
    },
    lockedButton: {
        backgroundColor: '#CFD8DC',
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 12,
    },
    lockedButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContainer: {
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 24,
        width: '100%',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    modalIconContainer: {
        marginBottom: 16,
    },
    modalIconGradient: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    modalSubTitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 24,
    },
    calcContainer: {
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        backgroundColor: '#FFF5FD', // Light pinkish purple from screenshot
    },
    calcRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    calcLabel: {
        fontSize: 14,
        color: '#666',
    },
    calcValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    calcDivider: {
        height: 1,
        backgroundColor: '#E1E1E1',
        marginVertical: 8,
    },
    calcLabelBold: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
    },
    calcValueBold: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#8B5CF6',
    },
    modalActions: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        gap: 12,
    },
    modalCancelButton: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalCancelText: {
        color: '#333',
        fontWeight: '600',
        fontSize: 16,
    },
    modalRedeemButton: {
        flex: 1,
        borderRadius: 12,
        overflow: 'hidden',
    },
    modalGradientButton: {
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalRedeemText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
});

export default RedeemPointsScreen;
