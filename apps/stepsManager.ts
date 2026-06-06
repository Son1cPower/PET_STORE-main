import { PetSteps } from "./steps/petSteps.ts";

class StepsManager {
  petSteps: PetSteps = new PetSteps();
}

export const stepsManager = new StepsManager();
