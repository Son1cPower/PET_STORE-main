import { stepsManager } from "../apps/stepsManager.ts";
import { flow } from "../framework/flow.ts";

export const options = {
  vus: 1,
  iterations: 1,
};

export default function () {

  const flowName = flow()
    .exec(stepsManager.petSteps.getAvailablePets)
    .exec(stepsManager.petSteps.getPendingPets)
    .exec(stepsManager.petSteps.getSoldPets)
    .exec(stepsManager.petSteps.getPetById)
    .exec(stepsManager.petSteps.getPetById, { pendingPetId: "soldPetId" , pendingPetName: "availablePetId"})
    .exec(stepsManager.petSteps.getAvailablePets)
    .result;

}



//   .exec((d) => stepsManager.petSteps.getPetById({ ...d, pendingPetId: d.soldPetId }))exec