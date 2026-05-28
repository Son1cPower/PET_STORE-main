import { BaseRequests } from "../services/baseRequests.ts";
import { Params } from 'k6/http';


export class PetService extends BaseRequests {


findPetsByStatus(status: 'available' | 'pending' | 'sold', params?:Params) {

return this.GET(`/v2/pet/findByStatus?status=${status}`, params);
}


findPetById(id: string, params?:Params) {
return this.GET(`/v2/pet/${id}`,params)
}


}

