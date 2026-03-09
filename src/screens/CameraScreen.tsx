import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { LoadingScanState } from '../components/LoadingScanState';
import { PokedexFrame } from '../components/PokedexFrame';
import { PokedexOverlayCard } from '../components/PokedexOverlayCard';
import { DetectionResult, MockDetectorService } from '../services/DetectorService';

const detector = new MockDetectorService();

export function CameraScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const [detection, setDetection] = useState<DetectionResult | null>(null);
    const [isScanning, setIsScanning] = useState(true);

    // Real implementation would use frame processor from expo-camera or react-native-vision-camera,
    // For Expo Camera v14+", there isn't a direct JS frame processor like React Native Vision Camera, 
    // so for our mock, we just run a loop.

    useEffect(() => {
        let mockScanInterval: NodeJS.Timeout;

        if (permission?.granted && isScanning) {
            detector.start();
            mockScanInterval = setInterval(async () => {
                const result = await detector.processFrame(null);
                if (result && result.confidence > 0.7) {
                    setDetection(result);
                    detector.stop(); // Stop scanning when found
                    setIsScanning(false);
                    // Auto-resume scan after 8 seconds (for testing)
                    setTimeout(() => {
                        setDetection(null);
                        setIsScanning(true);
                    }, 8000);
                }
            }, 500); // 2 fps throttle
        }

        return () => {
            detector.stop();
            if (mockScanInterval) clearInterval(mockScanInterval);
        };
    }, [permission, isScanning]);

    if (!permission) {
        return <View />; // Loading
    }

    if (!permission.granted) {
        return (
            <View style={styles.permissionContainer}>
                <Text style={styles.permissionText}>We need your permission to show the camera</Text>
                <Button onPress={requestPermission} title="Grant Permission" />
            </View>
        );
    }

    return (
        <PokedexFrame>
            <View style={styles.container}>
                <CameraView style={StyleSheet.absoluteFillObject} facing="back" />
                {isScanning && <LoadingScanState />}
                {detection && (
                    <PokedexOverlayCard
                        pokemonId={detection.pokemonId!}
                        pokemonName={detection.pokemonName!}
                    />
                )}
            </View>
        </PokedexFrame>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    permissionText: {
        textAlign: 'center',
        marginBottom: 20,
        fontSize: 16,
    },
});
