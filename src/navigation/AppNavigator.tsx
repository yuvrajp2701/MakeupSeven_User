import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from '../screen/auth/AuthStack';
import BottomTabNavigator from './BottomTabNavigator';
import SearchScreen from '../screen/SearchScreen';
import ProductScreen from '../screen/ProductScreen';
import WalletScreen from '../screen/WalletScreen';
import RedeemPointsScreen from '../screen/points/RedeemPointsScreen';
import InviteEarnScreen from '../screen/points/InviteEarnScreen';
import HowToEarnScreen from '../screen/points/HowToEarnScreen';


const RootStack = createNativeStackNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <RootStack.Navigator screenOptions={{ headerShown: false }}>
                <RootStack.Screen name="BottomTab" component={BottomTabNavigator} />
                <RootStack.Screen name="Auth" component={AuthStack} />
                <RootStack.Screen name="Products" component={ProductScreen} />
                <RootStack.Screen name="Search" component={SearchScreen} />
                <RootStack.Screen name="Wallet" component={WalletScreen} />
                <RootStack.Screen name="RedeemPoints" component={RedeemPointsScreen} />
                <RootStack.Screen name="InviteEarn" component={InviteEarnScreen} />
                <RootStack.Screen name="HowToEarn" component={HowToEarnScreen} />
            </RootStack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
