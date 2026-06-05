import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';

import ICON_SOURCE from '../../assets/images/icon.png';

type Props = {
  size?: number;
};

export function LanoMark({ size = 32 }: Props) {
  const radius = size * 0.22;
  return (
    <View
      style={[
        styles.box,
        styles.shadow,
        { width: size, height: size, borderRadius: radius },
      ]}
    >
      <Image
        source={ICON_SOURCE}
        style={[styles.image, { borderRadius: radius }]}
        contentFit="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    overflow: 'hidden',
  },
  shadow: {
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
