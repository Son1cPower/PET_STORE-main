import { check, group } from "k6";
import { requestsManager } from "../requestsManager.ts";
// @ts-ignore
import { randomItem } from "../../framework/k6Libs/k6Utils.js";

export class PetSteps {
  getAvailablePets<T extends object>(stepData: T = {} as T) {
    return group("Get Available Pets", function () {
      const resp: any =
        requestsManager.petService.findPetsByStatus("available");

      check(resp, { "status equals 200": (r) => r.status === 200 });

      const pets = JSON.parse(resp.body);
      const randomPet = randomItem(pets);
      const availablePetId: string = randomPet.id;

      console.log(`Found Available Pet ID: ${availablePetId}`);
      return { ...stepData, availablePetId };
    });
  }

  getSoldPets<T extends object>(stepData: T = {} as T) {
    return group("Get Sold Pets", function () {
      const resp: any = requestsManager.petService.findPetsByStatus("sold");

      check(resp, { "status equals 200": (r) => r.status === 200 });

      const pets = JSON.parse(resp.body);
      const randomPet = randomItem(pets);
      const soldPetId: string = randomPet.id;

      console.log(`Found Sold Pet ID: ${soldPetId}`);

      return { ...stepData, soldPetId };
    });
  }

  getPendingPets<T extends object>(stepData: T = {} as T) {
    return group("Get Pending Pets", function () {
      const resp: any = requestsManager.petService.findPetsByStatus("pending");

      check(resp, { "status equals 200": (r) => r.status === 200 });

      const pets = JSON.parse(resp.body);
      const randomPet = randomItem(pets);
      const pendingPetId: string = randomPet.id;
      const pendingPetName: string = randomPet.name;

      console.log(`Found Pending Pet ID: ${pendingPetId}`);
      console.log(`Found Pending Pet Name: ${pendingPetName}`);

      return { ...stepData, pendingPetId, pendingPetName };
    });
  }

  getPetById<K extends string>(idKey: K) {
    return function <T extends Record<K, string>>(stepData: T) {
      return group("Get Pet by ID", function () {
        const petID = stepData[idKey];

        const getPetByIdResp: any =
          requestsManager.petService.findPetById(petID);
        check(getPetByIdResp, { "status equals 200": (r) => r.status === 200 });

        console.log(`Found Pet by Id: ${getPetByIdResp.body}`);
        console.log(`Used Pet ID: ${petID}`);

        return { ...stepData, getPetByIdResp };
      });
    };
  }
}
