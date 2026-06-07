import { stepsManager } from "../apps/stepsManager.ts";
import { Flow } from "../framework/flow.ts";

export const options = {
  vus: 1,
  iterations: 1,
};

export default function () {

  const result = Flow.start()
    .step(stepsManager.petSteps.getAvailablePets)
    .step(stepsManager.petSteps.getPendingPets)
    .step(stepsManager.petSteps.getSoldPets)
    .step(stepsManager.petSteps.getPetById)
    .step(stepsManager.petSteps.getAvailablePets)
    .value;

}



//   .step((d) => stepsManager.petSteps.getPetById({ ...d, pendingPetId: d.soldPetId }))