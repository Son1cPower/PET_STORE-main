import {stepsManager} from '../apps/stepsManager.ts';


export const options = {
  vus: 1,
  iterations: 1,
};

export default function() {

// const availablePets = stepsManager.petSteps.getAvailablePets()
// const soldPets = stepsManager.petSteps.getSoldPets()
const pendingPets = stepsManager.petSteps.getPendingPets()





const foundById = stepsManager.petSteps.getPetById(pendingPets)

}    