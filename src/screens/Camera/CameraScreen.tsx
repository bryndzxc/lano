import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import {
  CameraView,
  PermissionStatus,
  useCameraPermissions,
  type FlashMode,
} from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import Feather from '@expo/vector-icons/Feather';

import { saveCapturedImage } from '@/services/files/images';
import { lightColors, radius, spacing, typography } from '@/theme';

const FRAME_COLOR = '#D4B86A';
const DARK_BG = '#0E1119';

export function CameraScreen() {
  const router = useRouter();
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [flash, setFlash] = useState<FlashMode>('off');
  const [busy, setBusy] = useState(false);

  // Auto-trigger the native OS permission prompt the first time the user
  // opens the camera (status is undetermined). After an explicit denial we
  // fall back to the PermissionDenied screen instead of re-prompting.
  useEffect(() => {
    if (permission?.status === PermissionStatus.UNDETERMINED) {
      requestPermission();
    }
  }, [permission?.status, requestPermission]);

  const navigateWithImage = (imageUri: string) => {
    router.replace({ pathname: '/receipt/new', params: { imageUri } });
  };

  const handleCapture = async () => {
    if (busy || !cameraRef.current) return;
    setBusy(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.9 });
      if (!photo?.uri) throw new Error('Capture returned no image.');
      const saved = await saveCapturedImage(photo.uri);
      navigateWithImage(saved);
    } catch (err) {
      Alert.alert(
        'Capture failed',
        err instanceof Error ? err.message : 'Please try again.',
      );
    } finally {
      setBusy(false);
    }
  };

  const handlePickFromLibrary = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (perm.status !== 'granted') {
        Alert.alert(
          'Photo access needed',
          'Allow Lano to access your photos so you can import a receipt image.',
        );
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 1,
        allowsEditing: false,
      });
      if (result.canceled) return;
      const asset = result.assets[0];
      if (!asset?.uri) return;
      const saved = await saveCapturedImage(asset.uri);
      navigateWithImage(saved);
    } catch (err) {
      Alert.alert(
        'Import failed',
        err instanceof Error ? err.message : 'Please try again.',
      );
    } finally {
      setBusy(false);
    }
  };

  // While permission is loading or the native prompt is up (undetermined),
  // show a neutral spinner rather than flashing the denied screen.
  if (!permission || permission.status === PermissionStatus.UNDETERMINED) {
    return (
      <View style={styles.permissionFallback}>
        <ActivityIndicator color={lightColors.text} />
      </View>
    );
  }

  if (!permission.granted) {
    return <PermissionDenied onRequest={requestPermission} canAskAgain={permission.canAskAgain} />;
  }

  const flashIcon = flash === 'off' ? 'zap-off' : 'zap';

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing="back"
        flash={flash}
      />

      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
        <View style={styles.topBar}>
          <Pressable
            onPress={() => router.back()}
            style={styles.iconButton}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Close camera"
          >
            <Feather name="x" size={24} color="#fff" />
          </Pressable>
          <Pressable
            onPress={() => setFlash((f) => (f === 'off' ? 'on' : 'off'))}
            style={styles.iconButton}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Flash ${flash === 'off' ? 'off' : 'on'}`}
          >
            <Feather name={flashIcon} size={22} color="#fff" />
          </Pressable>
        </View>

        <View style={styles.frameWrap}>
          <View style={styles.frame}>
            <Corner top left />
            <Corner top right />
            <Corner bottom left />
            <Corner bottom right />
          </View>
          <Text style={styles.instructionTitle}>Hold steady</Text>
          <Text style={styles.instructionBody}>
            Fit the entire receipt within the frame.
          </Text>
        </View>

        <View style={styles.bottomDock}>
          <Pressable
            onPress={handlePickFromLibrary}
            style={styles.dockSide}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Pick from photo library"
            disabled={busy}
          >
            <Feather name="image" size={22} color="#fff" />
          </Pressable>

          <Pressable
            onPress={handleCapture}
            style={styles.captureOuter}
            disabled={busy}
            accessibilityRole="button"
            accessibilityLabel="Capture receipt"
          >
            <View style={styles.captureRing}>
              {busy ? (
                <ActivityIndicator color={DARK_BG} />
              ) : (
                <View style={styles.captureInner} />
              )}
            </View>
          </Pressable>

          <View style={styles.dockSide} />
        </View>

        <Pressable
          onPress={() => router.replace('/receipt/new')}
          style={styles.manualLink}
          hitSlop={8}
          accessibilityRole="button"
        >
          <Text style={styles.manualLinkText}>Type details manually</Text>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

function Corner({
  top,
  bottom,
  left,
  right,
}: {
  top?: boolean;
  bottom?: boolean;
  left?: boolean;
  right?: boolean;
}) {
  return (
    <View
      style={[
        styles.corner,
        top ? styles.cornerTop : null,
        bottom ? styles.cornerBottom : null,
        left ? styles.cornerLeft : null,
        right ? styles.cornerRight : null,
      ]}
    >
      <View
        style={[
          styles.cornerLine,
          { top: 0, left: left ? 0 : undefined, right: right ? 0 : undefined, width: 22, height: 2 },
        ]}
      />
      <View
        style={[
          styles.cornerLine,
          {
            top: 0,
            bottom: 0,
            left: left ? 0 : undefined,
            right: right ? 0 : undefined,
            width: 2,
            height: 22,
            ...(bottom ? { top: undefined, bottom: 0 } : null),
            ...(top ? { top: 0, bottom: undefined } : null),
          },
        ]}
      />
    </View>
  );
}

function PermissionDenied({
  onRequest,
  canAskAgain,
}: {
  onRequest: () => void;
  canAskAgain: boolean;
}) {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.deniedContainer} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.deniedBody}>
        <View style={styles.deniedIcon}>
          <Feather name="camera-off" size={28} color={lightColors.textMuted} />
        </View>
        <Text style={styles.deniedTitle}>Camera access needed</Text>
        <Text style={styles.deniedText}>
          Lano needs your camera to scan receipts. You can also enter a receipt
          manually instead.
        </Text>
        {canAskAgain ? (
          <Pressable style={styles.deniedPrimary} onPress={onRequest}>
            <Text style={styles.deniedPrimaryText}>Allow camera</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.deniedPrimary} onPress={() => Linking.openSettings()}>
            <Text style={styles.deniedPrimaryText}>Open settings</Text>
          </Pressable>
        )}
        <Pressable
          style={styles.deniedSecondary}
          onPress={() => router.replace('/receipt/new')}
        >
          <Text style={styles.deniedSecondaryText}>Add manually</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: DARK_BG },
  safe: { flex: 1, justifyContent: 'space-between' },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.32)',
  },
  frameWrap: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  frame: {
    width: '100%',
    aspectRatio: 0.74,
    maxWidth: 320,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 32,
    height: 32,
  },
  cornerTop: { top: 0 },
  cornerBottom: { bottom: 0 },
  cornerLeft: { left: 0 },
  cornerRight: { right: 0 },
  cornerLine: {
    position: 'absolute',
    backgroundColor: FRAME_COLOR,
    borderRadius: 1,
  },
  instructionTitle: {
    marginTop: spacing.xl,
    fontSize: 22,
    fontWeight: '500',
    color: '#fff',
  },
  instructionBody: {
    marginTop: 6,
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    maxWidth: 280,
  },
  bottomDock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl + spacing.sm,
    paddingTop: spacing.lg,
  },
  dockSide: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureOuter: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
  },
  manualLink: {
    alignSelf: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  manualLinkText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  permissionFallback: {
    flex: 1,
    backgroundColor: lightColors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deniedContainer: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  deniedBody: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  deniedIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: lightColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  deniedTitle: {
    ...typography.h2,
    color: lightColors.text,
  },
  deniedText: {
    ...typography.body,
    color: lightColors.textMuted,
    textAlign: 'center',
  },
  deniedPrimary: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md + 2,
    borderRadius: radius.lg,
    backgroundColor: lightColors.primary,
  },
  deniedPrimaryText: {
    ...typography.bodyStrong,
    color: lightColors.textInverse,
  },
  deniedHint: {
    marginTop: spacing.md,
    ...typography.caption,
    color: lightColors.textDim,
    textAlign: 'center',
  },
  deniedSecondary: {
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
  },
  deniedSecondaryText: {
    ...typography.body,
    color: lightColors.textMuted,
    textDecorationLine: 'underline',
  },
});
