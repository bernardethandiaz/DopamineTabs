import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, Tabs } from 'expo-router';
import { Pressable } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={24} style={{ marginBottom: -2 }} {...props} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();

  const DOPA_BG = '#070A12';
  const DOPA_TEXT = '#EAF0FF';
  const DOPA_ACTIVE = '#FF4FD8'; // pink
  const DOPA_INACTIVE = 'rgba(234,240,255,0.55)';
  const DOPA_STROKE = 'rgba(255,255,255,0.12)';

  return (
    <Tabs
      screenOptions={{
        // Dopamine Tab Bar
        tabBarActiveTintColor: DOPA_ACTIVE,
        tabBarInactiveTintColor: DOPA_INACTIVE,
        tabBarStyle: {
          backgroundColor: DOPA_BG,
          borderTopColor: DOPA_STROKE,
          borderTopWidth: 1,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
        },

        // Dopamine Header
        headerShown: useClientOnlyValue(false, true),
        headerStyle: { backgroundColor: DOPA_BG },
        headerTitleStyle: { color: DOPA_TEXT, fontWeight: '800' },
        headerTintColor: DOPA_TEXT, // back button/icon color

        // Optional: remove header shadow line on iOS
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <TabBarIcon name="bolt" color={color} />,
          headerRight: () => (
            <Link href="/modal" asChild>
              <Pressable>
                {({ pressed }) => (
                  <FontAwesome
                    name="info-circle"
                    size={22}
                    color={DOPA_TEXT}
                    style={{ marginRight: 15, opacity: pressed ? 0.5 : 1 }}
                  />
                )}
              </Pressable>
            </Link>
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Goals',
          tabBarIcon: ({ color }) => <TabBarIcon name="star" color={color} />,
        }}
      />
    </Tabs>
  );
}
