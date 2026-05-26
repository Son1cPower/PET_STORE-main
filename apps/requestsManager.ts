import { PetService} from "../apps/services/pet.ts";


class RequestsManager {
petService: PetService = new PetService();


}
export const requestsManager = new RequestsManager();




