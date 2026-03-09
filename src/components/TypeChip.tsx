import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

interface TypeChipProps {
    type: string;
}

export const TypeChip: React.FC<TypeChipProps> = ({ type }) => {
    const typeColor = colors.types[type.toLowerCase()] || colors.lightGrey;

    return (
        <View style={[styles.container, { backgroundColor: typeColor }]}>
            <Text style={styles.text}>{type.toUpperCase()}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 16,
        marginRight: 6,
        marginBottom: 6,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
        elevation: 2,
    },
    text: {
        color: colors.white,
        fontFamily: typography.fonts.regular,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
    },
});
