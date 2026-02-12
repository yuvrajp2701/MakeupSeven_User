import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const ProfileScreen = ({ navigation }: any) => (
    <View style={styles.container}>
        <Text style={styles.text}>Profile Screen</Text>
        <Button title="Go to Wallet" onPress={() => navigation.navigate('Wallet')} />
    </View>
);

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
    text: { fontSize: 20, color: '#000' },
});

export default ProfileScreen;
