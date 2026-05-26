 import {}
 
 
 
 
 
 
 
 
 
 
 
 group('Default group', function () {
   
  const resp: any = http.get('https://petstore.swagger.io/v2/pet/findByStatus?status=available');


  check(resp, { 'status equals 200': (r) => r.status === 200 });





        console.log(`response Body: ${resp.body}`);
    

    const pets = JSON.parse(resp.body);





    const randomPet = randomItem(pets);




    console.log(`Random Pet: ${JSON.stringify(randomPet)}`);
    console.log(`Random Pet Name: ${randomPet.name}`);





    const foundPet = pets.find( (pet: any) => pet.name === randomPet.name) ?? 'somePet_NOT_FOUND';

console.log(`Found Pet!!!!: ${JSON.stringify(foundPet)}`);


    console.log(`Found Pet by Name: ${JSON.stringify(foundPet)}`);
    console.log(`Found Pet ID: ${foundPet.id}`);
  });