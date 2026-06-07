import { stepsManager } from "../apps/stepsManager.ts";
import { flow } from "../framework/flow.ts";

export const options = {
  vus: 1,
  iterations: 1,
};

export default function () {

  const result = flow()
    .step(stepsManager.petSteps.getAvailablePets)
    .step(stepsManager.petSteps.getPendingPets)
    .step(stepsManager.petSteps.getSoldPets)
    .step(stepsManager.petSteps.getPetById)
    .step(stepsManager.petSteps.getPetById, { pendingPetId: "soldPetId" , pendingPetName: "availablePetId"})
    .step(stepsManager.petSteps.getAvailablePets)
    .value;

}



//   .step((d) => stepsManager.petSteps.getPetById({ ...d, pendingPetId: d.soldPetId }))