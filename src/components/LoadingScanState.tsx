import React, { useEffect } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';

const { height } = Dimensions.get('window');

export const LoadingScanState: React.FC = () => {
    const scanPosition = useSharedValue(0);

    useEffect(() => {
        scanPosition.value = withRepeat(
            withSequence(
                withTiming(height - 100, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
                withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.ease) })
            ),
            -1, // infinite
            true // reverse
        );
    }, [scanPosition]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateY: scanPosition.value }],
        };
    });

    return (
        <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
            <View style={styles.reticleContainer}>
                {/* Simple viewfinder corners */}
                <View style={[styles.corner, styles.topLeft]} />
                <View style={[styles.corner, styles.topRight]} />
                <View style={[styles.corner, styles.bottomLeft]} />
                <View style={[styles.corner, styles.bottomRight]} />
            </View>
            <Animated.View style={[styles.scanLine, animatedStyle]} />
        </View>
    );
};

const styles = StyleSheet.create({
    reticleContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        margin: 40,
    },
    corner: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderColor: 'rgba(255, 255, 255, 0.7)',
    },
    topLeft: {
        top: 0,
        left: 0,
        borderTopWidth: 4,
        borderLeftWidth: 4,
    },
    topRight: {
        top: 0,
        right: 0,
        borderTopWidth: 4,
        borderRightWidth: 4,
    },
    bottomLeft: {
        bottom: 0,
        left: 0,
        borderBottomWidth: 4,
        borderLeftWidth: 4,
    },
    bottomRight: {
        bottom: 0,
        right: 0,
        borderBottomWidth: 4,
        borderRightWidth: 4,
    },
    scanLine: {
        width: '100%',
        height: 3,
        backgroundColor: 'rgba(255, 0, 0, 0.6)',
        shadowColor: '#ff0000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 5,
    },
});
