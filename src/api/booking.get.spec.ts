import {test, expect} from '@playwright/test';
import {faker} from '@faker-js/faker';
import type {bookingDetails} from '../models/Booking.ts'
import {BookingService} from '../services/BookingService.ts';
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

        
test.describe('restful broker tests', () => 
{
    test("get booking", async({request}) => 
    {
        const bookingservice = new BookingService();
        const bookingResponse = await bookingservice.getBooking('1');
        expect(bookingResponse.status()).toBe(200);
        await expect(bookingResponse).toBeOK();
        await expect(bookingResponse.length).toBeGreaterThan(0);
        await expect(bookingResponse).toBeInstanceOf(Array);
        console.log(bookingResponse[0]);

    }
    )
    test("create booking", async({request}) => 
        
        const postBookingRequest = await request.post('/booking', { headers: {'Content-Type': 'application/json'}, data: bookingdetails } );
        const postresponse = await postBookingRequest.json();
        const bookingId = postresponse.bookingid;
        const getBookingRequest = await request.get(`/booking/${bookingId}`);
        const getResponse = await getBookingRequest.json();
        expect(getResponse).toMatchObject({
            firstname: bookingdetails.firstname,
            lastname: bookingdetails.lastname,
            totalprice: bookingdetails.totalprice,
            depositpaid: bookingdetails.depositpaid,
            bookingdates: bookingdetails.bookingdates,
            additionalneeds: bookingdetails.additionalneeds
        });

        const newbookingdetails : bookingDetails = {firstname : faker.person.firstName(), lastname: faker.person.lastName(), totalprice: parseInt(faker.finance.amount({min: 1, max:1000, dec: 2, autoFormat: true})),
        depositpaid: true, bookingdates: bookingdates1, additionalneeds: faker.food.dish()};
        const updateBookingRequest = await request.put(`/booking/${bookingId}`, 
           {headers: {'cookie': `token= ${token}`,'Content-Type': 'application/json',  'Accept': 'application/json'},
           data: newbookingdetails });
        // put dont have API Response, its directly JSON body
         expect(updateBookingRequest.status()).toBe(200);
        const newGetResponse = await request.get(`/booking/${bookingId}`)
        const updatedResponse = await newGetResponse.json();
         expect(updatedResponse).toMatchObject({
            firstname: newbookingdetails.firstname,
            lastname: newbookingdetails.lastname,
            totalprice: newbookingdetails.totalprice,
            depositpaid: newbookingdetails.depositpaid,
            bookingdates: newbookingdetails.bookingdates,
            additionalneeds: newbookingdetails.additionalneeds
        });)
});