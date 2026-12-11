import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/tabs';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../../components/Icon';
import { useAuth } from '../../lib/auth';
import { useTheme } from '../../theme/theme';

/**
 * Tab bar content height: 5pt item padding, 28pt icon slot, label (16pt line + 2pt gap), 5pt padding,
 * plus a little air on top. The default 49pt squeezed the Manrope labels until they were cut off.
 */
const TAB_BAR_HEIGHT = 62;
const PLUS_SIZE = 46;

export default function TabsLayout() {
  const { c, font, radius, type } = useTheme();
  const { session } = useAuth();
  const insets = useSafeAreaInsets();
  // iPhones with a home indicator report ~34pt; older/web report 0, so keep a small gap.
  const bottomPad = insets.bottom > 0 ? insets.bottom : 6;
  if (!session) return <Redirect href="/sign-in" />;

  const tab = (name: string) =>
    function TabIcon({ color }: { color: unknown }) {
      return <Icon name={name} size={24} color={typeof color === "string" ? color : c.muted} />;
    };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.accent,
        tabBarInactiveTintColor: c.muted,
        tabBarStyle: {
          backgroundColor: c.tabBg,
          borderTopColor: c.line,
          height: TAB_BAR_HEIGHT + bottomPad,
          paddingTop: 4,
          paddingBottom: bottomPad,
        },
        tabBarLabelStyle: { fontFamily: font.semibold, fontSize: type.tab, lineHeight: 16, marginTop: 2 },
        sceneStyle: { backgroundColor: c.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: tab('home') }} />
      <Tabs.Screen name="ranks" options={{ title: 'Ranks', tabBarIcon: tab('trophy') }} />
      <Tabs.Screen
        name="log"
        options={{
          title: 'Log',
          tabBarLabel: () => null,
          tabBarAccessibilityLabel: 'Log activity',
          tabBarIcon: () => (
            <View
              style={{
                width: PLUS_SIZE,
                height: PLUS_SIZE,
                // The icon slot is only 28pt tall and sits above the (hidden) label,
                // so push the circle down to the middle of the bar.
                marginTop: 18,
                borderRadius: radius.pill,
                backgroundColor: c.accent,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="plus" size={26} color={c.onAccent} />
            </View>
          ),
        }}
      />
      <Tabs.Screen name="you" options={{ title: 'You', tabBarIcon: tab('user') }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: tab('settings') }} />
    </Tabs>
  );
}
