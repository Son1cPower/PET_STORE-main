import {PetSteps} from './steps/pet.ts';

class StepsManager {
    petSteps: PetSteps = new PetSteps();
}

export const stepsManager =  new StepsManager();
