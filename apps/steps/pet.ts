import { check, group } from 'k6';
import {requestsManager} from '../requestsManager.ts'; 
// @ts-ignore
import {randomItem} from '../../framework/k6Libs/k6Utils.js'; 



export class PetSteps {


getAvailablePets() {
return group('Find Available Pets', function () {
 
 const resp: any = requestsManager.petService.findPetsByStatus('available')
check(resp, { 'status equals 200': (r) => r.status === 200 });
 
  const pets = JSON.parse(resp.body);
  const randomPet = randomItem(pets);
 
     console.log(`Random Pet: ${JSON.stringify(randomPet)}`);
     console.log(`Random Pet Name: ${randomPet.name}`);
   });
}


getSoldPets() {
return group('Find Sold Pets', function () {
 
 const resp: any = requestsManager.petService.findPetsByStatus('sold')
check(resp, { 'status equals 200': (r) => r.status === 200 });
 
  const pets = JSON.parse(resp.body);
  const randomPet = randomItem(pets);
 
     console.log(`Random Pet: ${JSON.stringify(randomPet)}`);
     console.log(`Random Pet Name: ${randomPet.name}`);
   });
}


getPendingPets() {
return group('Find Pending Pets', function () {
 
  const resp: any = requestsManager.petService.findPetsByStatus('pending')
  check(resp, { 'status equals 200': (r) => r.status === 200 });
    //   console.log(`response Body: ${resp.body}`);
    const pets = JSON.parse(resp.body);

    const randomPet = randomItem(pets);
      console.log(`Random Pet: ${JSON.stringify(randomPet)}`);



   
    const petId: string = randomPet.id

    console.log(`Found Pet ID: ${randomPet.id}`);

    return petId
   });
}




getPetById(petId:  string){

 return group('Get Pet By Id', function () {
 
 const resp = requestsManager.petService.findPetById(petId)
check(resp, { 'status equals 200': (r) => r.status === 200 });

console.log(`URL : ${resp.request.url}`);
  console.log(`Pet is : ${resp.body}`);

   });   
}




}
 
 
 
 













