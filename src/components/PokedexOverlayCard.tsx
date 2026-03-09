import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp, FadeOutDown } from 'react-native-reanimated';
import { PokeApiService, PokemonViewModel } from '../services/PokeApiService';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { TypeChip } from './TypeChip';

interface Props {
    pokemonId: number;
    pokemonName: string;
}

export const PokedexOverlayCard: React.FC<Props> = ({ pokemonId, pokemonName }) => {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<PokemonViewModel | null>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        let active = true;

        const fetchPokemon = async () => {
            setLoading(true);
            setError(false);
            try {
                const result = await PokeApiService.getPokemon(pokemonId);
                if (active) {
                    setData(result);
                }
            } catch (e) {
                if (active) setError(true);
            } finally {
                if (active) setLoading(false);
            }
        };

        fetchPokemon();

        return () => {
            active = false;
        };
    }, [pokemonId]);

    return (
        <Animated.View
            entering={FadeInUp.springify()}
            exiting={FadeOutDown.springify()}
            style={styles.cardContainer}
        >
            <View style={styles.cardInner}>
                {loading && (
                    <View style={styles.centerContainer}>
                        <ActivityIndicator size="large" color={colors.pokedexRed} />
                        <Text style={styles.loadingText}>IDENTIFYING...</Text>
                    </View>
                )}

                {error && (
                    <View style={styles.centerContainer}>
                        <Text style={styles.errorText}>No Data Found.</Text>
                    </View>
                )}

                {data && !loading && !error && (
                    <View style={styles.dataContainer}>
                        <View style={styles.headerRow}>
                            <Text style={styles.idText}>#{data.id.toString().padStart(3, '0')}</Text>
                            <Text style={styles.nameText}>{data.name.toUpperCase()}</Text>
                        </View>

                        <View style={styles.imageContainer}>
                            {data.imageUrl ? (
                                <Image source={{ uri: data.imageUrl }} style={styles.image} resizeMode="contain" />
                            ) : (
                                <Text>No Image</Text>
                            )}
                        </View>

                        <View style={styles.typesRow}>
                            {data.types.map((type) => (
                                <TypeChip key={type} type={type} />
                            ))}
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.infoText}>HT: {data.heightDm / 10} m</Text>
                            <Text style={styles.infoText}>WT: {data.weightHg / 10} kg</Text>
                        </View>

                        {data.flavorText && (
                            <View style={styles.flavorContainer}>
                                <Text style={styles.flavorText}>{data.flavorText}</Text>
                            </View>
                        )}

                        <View style={styles.statsContainer}>
                            {data.stats.slice(0, 3).map((stat) => (
                                <View key={stat.key} style={styles.statRow}>
                                    <Text style={styles.statName}>{stat.key.toUpperCase()}:</Text>
                                    <Text style={styles.statValue}>{stat.value}</Text>
                                </View>
                            ))}
                        </View>

                    </View>
                )}
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        position: 'absolute',
        bottom: 24,
        left: 24,
        right: 24,
        backgroundColor: colors.lcdGreen,
        borderRadius: 8,
        borderWidth: 8,
        borderColor: colors.lightGrey,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 5,
        elevation: 8,
        minHeight: 300,
    },
    cardInner: {
        flex: 1,
        padding: 16,
        backgroundColor: 'rgba(0,0,0,0.05)',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 200,
    },
    loadingText: {
        marginTop: 10,
        fontFamily: typography.fonts.mono,
        color: colors.darkGrey,
        fontWeight: '700',
    },
    errorText: {
        fontFamily: typography.fonts.mono,
        color: colors.pokedexRed,
        fontWeight: '700',
    },
    dataContainer: {
        flex: 1,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        borderBottomWidth: 2,
        borderBottomColor: colors.darkGrey,
        paddingBottom: 4,
        marginBottom: 8,
    },
    idText: {
        fontFamily: typography.fonts.mono,
        fontSize: typography.sizes.lg,
        color: colors.darkGrey,
        fontWeight: '700',
    },
    nameText: {
        fontFamily: typography.fonts.mono,
        fontSize: typography.sizes.xl,
        color: colors.black,
        fontWeight: '900',
    },
    imageContainer: {
        alignItems: 'center',
        marginVertical: 10,
        backgroundColor: 'rgba(255,255,255,0.4)',
        borderRadius: 8,
        padding: 10,
    },
    image: {
        width: 120,
        height: 120,
    },
    typesRow: {
        flexDirection: 'row',
        marginBottom: 10,
        flexWrap: 'wrap',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    infoText: {
        fontFamily: typography.fonts.mono,
        color: colors.darkGrey,
        fontSize: typography.sizes.sm,
        fontWeight: '700',
    },
    flavorContainer: {
        marginBottom: 10,
        padding: 8,
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
    },
    flavorText: {
        fontFamily: typography.fonts.mono,
        color: colors.black,
        fontSize: 10,
        lineHeight: 14,
    },
    statsContainer: {
        marginTop: 4,
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 2,
    },
    statName: {
        fontFamily: typography.fonts.mono,
        fontSize: 10,
        color: colors.darkGrey,
        fontWeight: '700',
    },
    statValue: {
        fontFamily: typography.fonts.mono,
        fontSize: 10,
        color: colors.black,
        fontWeight: '700',
    },
});
