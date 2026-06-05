import { PetService} from "./services/petService.ts";


class RequestsManager {
petService: PetService = new PetService();


}
export const requestsManager = new RequestsManager();




