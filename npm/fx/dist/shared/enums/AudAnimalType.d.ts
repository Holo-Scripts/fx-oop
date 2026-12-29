export declare const AudAnimalType: Readonly<{
    readonly AUD_ANIMAL_NONE: -1;
    readonly AUD_ANIMAL_BOAR: 0;
    readonly AUD_ANIMAL_CHICKEN: 1;
    readonly AUD_ANIMAL_DOG: 2;
    readonly AUD_ANIMAL_DOG_ROTTWEILER: 3;
    readonly AUD_ANIMAL_HORSE: 4;
    readonly AUD_NUM_ANIMALS: 5;
}>;
export type AudAnimalType = (typeof AudAnimalType)[keyof typeof AudAnimalType];
