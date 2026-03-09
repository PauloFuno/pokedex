import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export type PokemonViewModel = {
    id: number;
    name: string;
    types: string[];
    abilities: string[];
    stats: { key: string; value: number }[];
    imageUrl: string | null;
    heightDm: number;
    weightHg: number;
    flavorText?: string;
};

const CACHE_PREFIX = '@pokedex_api_cache_';
const CACHE_EXPIRY_MS = 1000 * 60 * 60 * 24 * 7; // 1 week

export class PokeApiService {
    static async getPokemon(identifier: string | number): Promise<PokemonViewModel> {
        const cacheKey = `${CACHE_PREFIX}${identifier}`;

        try {
            // 1. Check cache
            const cachedData = await AsyncStorage.getItem(cacheKey);
            if (cachedData) {
                const { data, timestamp } = JSON.parse(cachedData);
                if (Date.now() - timestamp < CACHE_EXPIRY_MS) {
                    return data;
                }
            }

            // 2. Fetch if not in cache or expired
            const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${identifier}`);
            const raw = response.data;

            const viewModel: PokemonViewModel = {
                id: raw.id,
                name: raw.name,
                types: raw.types.map((t: any) => t.type.name),
                abilities: raw.abilities.map((a: any) => a.ability.name),
                stats: raw.stats.map((s: any) => ({
                    key: s.stat.name,
                    value: s.base_stat,
                })),
                imageUrl:
                    raw.sprites?.other?.['official-artwork']?.front_default ||
                    raw.sprites?.front_default ||
                    null,
                heightDm: raw.height,
                weightHg: raw.weight,
            };

            // Try to fetch species for flavor text (optional)
            try {
                const speciesRes = await axios.get(`https://pokeapi.co/api/v2/pokemon-species/${identifier}`);
                const flavorEntries = speciesRes.data.flavor_text_entries;
                const enFlavor = flavorEntries.find((f: any) => f.language.name === 'en');
                if (enFlavor) {
                    viewModel.flavorText = enFlavor.flavor_text.replace(/[\n\f]/g, ' ');
                }
            } catch (speciesErr) {
                console.log('Failed to fetch species info, continuing without flavor text.', speciesErr);
            }

            // 3. Save to cache
            await AsyncStorage.setItem(
                cacheKey,
                JSON.stringify({ data: viewModel, timestamp: Date.now() })
            );

            return viewModel;
        } catch (error) {
            console.error(`Failed to fetch PokeAPI for ${identifier}`, error);
            throw error;
        }
    }
}
