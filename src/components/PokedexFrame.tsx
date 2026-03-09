import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';

interface PokedexFrameProps {
    children: React.ReactNode;
}

export const PokedexFrame: React.FC<PokedexFrameProps> = ({ children }) => {
    return (
        <SafeAreaView style={styles.container}>
            {/* Top Header Section (Lights) */}
            <View style={styles.topSection}>
                <View style={styles.mainLensContainer}>
                    <View style={styles.mainLensOutLine}>
                        <View style={styles.mainLens} />
                        <View style={styles.lensHighlight} />
                    </View>
                </View>

                <View style={styles.smallLightsContainer}>
                    <View style={[styles.smallLight, { backgroundColor: colors.ledRed }]} />
                    <View style={[styles.smallLight, { backgroundColor: colors.ledYellow }]} />
                    <View style={[styles.smallLight, { backgroundColor: colors.ledGreen }]} />
                </View>
            </View>

            {/* Divider */}
            <View style={styles.divider}>
                <View style={styles.dividerLine} />
            </View>

            {/* Main Content Area (Screen) */}
            <View style={styles.contentArea}>
                {children}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.pokedexRed,
    },
    topSection: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        padding: 16,
        height: 100,
    },
    mainLensContainer: {
        backgroundColor: colors.white,
        padding: 2,
        borderRadius: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 5,
    },
    mainLensOutLine: {
        backgroundColor: colors.darkGrey,
        padding: 4,
        borderRadius: 38,
    },
    mainLens: {
        width: 50,
        height: 50,
        backgroundColor: colors.ledBlue,
        borderRadius: 25,
        borderWidth: 2,
        borderColor: 'rgba(0,0,0,0.5)',
    },
    lensHighlight: {
        position: 'absolute',
        top: 10,
        left: 10,
        width: 15,
        height: 15,
        backgroundColor: 'rgba(255,255,255,0.6)',
        borderRadius: 10,
    },
    smallLightsContainer: {
        flexDirection: 'row',
        marginLeft: 20,
        marginTop: 10,
    },
    smallLight: {
        width: 14,
        height: 14,
        borderRadius: 7,
        marginRight: 8,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.5)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.3,
        shadowRadius: 1,
    },
    divider: {
        height: 40,
    },
    dividerLine: {
        height: 2,
        backgroundColor: colors.darkGrey,
        marginTop: 10,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.4)',
    },
    contentArea: {
        flex: 1,
        backgroundColor: colors.pokedexRedDark,
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: colors.darkGrey,
        overflow: 'hidden',
    },
});
