import {faker} from '@faker-js/faker';
import type {bookingDates, bookingDetails} from '../models/Booking.ts';

export async function generateBookingDetails(): Promise<bookingDetails>{

    const cDate = new Date(Date.now()).toISOString().split('T')[0]!;
    const coutDate = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]!;
    const bookingdates1 = { checkin: cDate, checkout: coutDate };
    const bookingdetails : bookingDetails = {firstname : faker.person.firstName(), lastname: faker.person.lastName(), totalprice: parseInt(faker.finance.amount({min: 1, max:1000, dec: 2, autoFormat: true})),
        depositpaid: true, bookingdates: bookingdates1, additionalneeds: faker.food.dish()};
        return bookingdetails;
}

