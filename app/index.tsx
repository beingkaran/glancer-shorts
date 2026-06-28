import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Redirect } from 'expo-router';
import { isOnboarded } from '../lib/storage';
import { colors } from '../lib/theme';

export default function Index() {
  const [ready, setReady] = useState(false);
  const [seen, setSeen] = useState(true);

  useEffect(() => {
    isOnboarded().then((v) => { setSeen(v); setReady(true); });
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.purple} size="large" />
      </View>
    );
  }

  return <Redirect href={seen ? '/(tabs)/stories' : '/onboarding'} />;
}