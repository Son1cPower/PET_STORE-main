import { check, group } from "k6";
import { requestsManager } from "../requestsManager.ts";
// @ts-ignore
import { randomItem } from "../../framework/k6Libs/k6Utils.js";

export class PetSteps {
  getAvailablePets() {
    return group("Get Available Pets", function () {
      const resp: any =
      requestsManager.petService.findPetsByStatus("available");

      check(resp, { "status equals 200": (r) => r.status === 200 });

      const pets = JSON.parse(resp.body);
      const randomPet = randomItem(pets);
      const petId = randomPet.id;

      console.log(`Found Pet ID: ${petId}`);
      return petId;
    });
  }

  getSoldPets() {
    return group("Get Sold Pets", function () {
      const resp: any =
      requestsManager.petService.findPetsByStatus("sold");

      check(resp, { "status equals 200": (r) => r.status === 200 });

      const pets = JSON.parse(resp.body);
      const randomPet = randomItem(pets);
      const petId = randomPet.id;

      console.log(`Found Pet ID: ${petId}`);


      return petId;


    });
  }


  getPendingPets() {
    return group("Get Pending Pets", function () {
      const resp: any =
      requestsManager.petService.findPetsByStatus("pending");

      check(resp, { "status equals 200": (r) => r.status === 200 });

      const pets = JSON.parse(resp.body);
      const randomPet = randomItem(pets);
      const petId = randomPet.id;
      const petName = randomPet.name;

      console.log(`Found Pet ID: ${petId}`);
      console.log(`Found Pet Name: ${petName}`);

      return {petId, petName};
    });
  }


 getPetById(petId: string) {


 return group("Get Pet by ID", function () {

 const resp: any = requestsManager.petService.findPetById(petId)
  check(resp, { "status equals 200": (r) => r.status === 200 });

  console.log(`Found Pet by Id: ${resp.body}`);

 })


}

}
