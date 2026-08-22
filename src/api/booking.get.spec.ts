import {test, expect} from '@playwright/test';
import {faker} from '@faker-js/faker';
/* APIResponse
├── status()
├── headers()
├── json()
├── text()
└── body()

          ↓ json()

JSON body
├── properties
├── arrays
└── values */
interface bookingDates {
        checkin : string,
        checkout : string
    };
interface bookingDetails  
         {firstname : string,
          lastname : string,
    totalprice : number,
    depositpaid : boolean,
    bookingdates : bookingDates,
    additionalneeds : string };
    const bookingdates : bookingDates =  { checkin: "${faker.date.soon()}", checkout: "${faker.date.soon()}"} ;
    const bookingdetails : bookingDetails = {firstname : faker.person.firstName(), lastname: faker.person.lastName(), totalprice: faker.finance.amount(),
        depositpaid: true, bookingdates: bookingdates, additionalneeds: faker.food.dish()};
     
test.describe('restful broker tests', () => 
{
    test("get booking", async({request}) => 
    {
        const authResponse =await request.post('/auth', {data: {'username': 'admin', 'password': 'password123'}, headers: {'Content-Type': 'application/json'}});
        const response = await (authResponse).json();
        const token = response.token;
        const bookingResponse = await request.get('/booking', {headers: {Accept: `${token}`}});
        const bookings = await bookingResponse.json();
        expect(bookingResponse.status()).toBe(200);
        await expect(bookingResponse).toBeOK();
        await expect(bookings.length).toBeGreaterThan(0);
        await expect(bookings).toBeInstanceOf(Array);
        console.log(bookings[0]);

        
        const postBookingRequest = await request.post('/booking', { headers: {'Content-Type': 'application/json'}, data: bookingdetails } );
        const postresponse = await postBookingRequest.json();
        const bookingId = postresponse.bookingId;
        const getBookingRequest = await request.get("/${bookingId}");
        const getResponse = await getBookingRequest.json();
        await expect(getResponse).toBeInstanceOf(Object);
        await expect(getResponse).toEqual(bookingdetails);


    })
    });