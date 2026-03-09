export type DetectionResult = {
    pokemonId?: number;
    pokemonName?: string;
    confidence: number;
    bbox?: { x: number; y: number; w: number; h: number };
};

export interface DetectorService {
    start(): void;
    stop(): void;
    processFrame(frameData: any): Promise<DetectionResult | null>;
}

// A mock detector that occasionally "detects" a Pikachu for the MVP
export class MockDetectorService implements DetectorService {
    private isRunning = false;

    start() {
        this.isRunning = true;
    }

    stop() {
        this.isRunning = false;
    }

    async processFrame(frameData: any): Promise<DetectionResult | null> {
        if (!this.isRunning) return null;

        // Simulate network latency / processing time
        await new Promise((resolve) => setTimeout(resolve, 300));

        // 10% chance to detect a pokemon in this frame
        if (Math.random() > 0.90) {
            return {
                pokemonId: 25, // Pikachu
                pokemonName: 'pikachu',
                confidence: 0.85 + Math.random() * 0.1, // 0.85 - 0.95
            };
        }

        return null; // Nothing detected
    }
}
