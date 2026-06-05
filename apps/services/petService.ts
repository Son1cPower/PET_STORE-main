import { BaseRequests } from "./baseRequests.ts";
import { Params } from "k6/http";

export class PetService extends BaseRequests {
  findPetsByStatus(status: "available" | "pending" | "sold", params?: Params) {
    return this.GET(`/v2/pet/findByStatus?status=${status}`, params);
  }

 findPetById(petId: string, params?: Params) {
    return this.GET(`/v2/pet/${petId}`, params);
  }
}
