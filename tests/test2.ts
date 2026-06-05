import {stepsManager} from "../apps/stepsManager.ts";




export const options = {
  vus: 1,
  iterations: 1,
};

export default function() {

const res = stepsManager.petSteps.getAvailablePets();
const pendingPets = stepsManager.petSteps.getPendingPets();
const soldPets = stepsManager.petSteps.getSoldPets();





const petById = stepsManager.petSteps.getPetById(soldPets);
}