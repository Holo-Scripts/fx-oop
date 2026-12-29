export declare const CamViewMode: Readonly<{
    readonly THIRD_PERSON_NEAR: 0;
    readonly THIRD_PERSON_MEDIUM: 1;
    readonly THIRD_PERSON_FAR: 2;
    readonly CINEMATIC: 3;
    readonly FIRST_PERSON: 4;
}>;
export type CamViewMode = (typeof CamViewMode)[keyof typeof CamViewMode];
