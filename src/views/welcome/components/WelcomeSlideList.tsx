import { SymbolView } from 'expo-symbols';
import { useEffect, useRef } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import type { WelcomeFeatureSlide } from '@/models';
import { useAppTheme } from '@/theme';

interface WelcomeSlideListProps {
  slides: WelcomeFeatureSlide[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
}

/**
 * Horizontal paged carousel presenting Expense Manager value propositions.
 */
export function WelcomeSlideList({
  slides,
  activeIndex,
  onChangeIndex,
}: WelcomeSlideListProps) {
  const { width } = useWindowDimensions();
  const { colors, radii, spacing, typography } = useAppTheme();
  const listRef = useRef<FlatList<WelcomeFeatureSlide>>(null);
  const slideWidth = Math.max(width - spacing.xl * 2, 260);

  useEffect(() => {
    listRef.current?.scrollToIndex({
      index: activeIndex,
      animated: true,
    });
  }, [activeIndex]);

  const handleMomentumEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const nextIndex = Math.round(offsetX / slideWidth);
    if (nextIndex !== activeIndex) {
      onChangeIndex(nextIndex);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        decelerationRate="fast"
        snapToInterval={slideWidth}
        snapToAlignment="start"
        onMomentumScrollEnd={handleMomentumEnd}
        getItemLayout={(_, index) => ({
          length: slideWidth,
          offset: slideWidth * index,
          index,
        })}
        renderItem={({ item }) => (
          <View
            style={[
              styles.slideCard,
              {
                width: slideWidth,
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: radii.xl,
                padding: spacing.xl,
              },
            ]}
          >
            <View style={styles.slideTopRow}>
              <View
                style={[
                  styles.iconBadge,
                  {
                    backgroundColor: colors.primarySoft,
                    borderRadius: radii.md,
                  },
                ]}
              >
                <SymbolView
                  name={item.icon}
                  size={22}
                  tintColor={colors.primary}
                  fallback={<Text style={[typography.title, { color: colors.primary }]}>●</Text>}
                />
              </View>
              <View
                style={[
                  styles.tagPill,
                  {
                    backgroundColor: colors.surfaceMuted,
                    borderRadius: radii.pill,
                  },
                ]}
              >
                <Text style={[typography.label, { color: colors.textSecondary }]}>
                  {item.badge}
                </Text>
              </View>
            </View>

            <Text
              style={[
                typography.h2,
                { color: colors.textPrimary, marginTop: spacing.lg },
              ]}
            >
              {item.title}
            </Text>
            <Text
              style={[
                typography.body,
                { color: colors.textSecondary, marginTop: spacing.sm },
              ]}
            >
              {item.description}
            </Text>
          </View>
        )}
      />

      <View style={[styles.dotsRow, { marginTop: spacing.lg }]}>
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <Pressable
              key={slide.id}
              accessibilityRole="button"
              accessibilityLabel={`Go to slide ${index + 1}`}
              onPress={() => onChangeIndex(index)}
              hitSlop={8}
              style={[
                styles.dot,
                {
                  width: isActive ? 24 : 8,
                  backgroundColor: isActive ? colors.primary : colors.border,
                },
              ]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  slideCard: {
    borderWidth: 1,
  },
  slideTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBadge: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
});
