import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';
import { ActivityListScreen } from '../screens/ActivityListScreen';
import { ActivityDetailScreen } from '../screens/ActivityDetailScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName='ActivityList'>
                <Stack.Screen
                    name="ActivityList"
                    component={ActivityListScreen}
                    options={{title: 'Activity Wishist'}}/>
                <Stack.Screen
                    name="ActivityDetail"
                    component={ActivityDetailScreen}
                    options={{title: 'Activity'}} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}