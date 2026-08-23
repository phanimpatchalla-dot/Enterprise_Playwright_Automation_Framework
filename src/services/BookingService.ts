import {ApiClient} from '../clients/ApiClient.ts';
import type {bookingDates, bookingDetails} from '../models/Booking.ts';

export class BookingService{
    constructor(private readonly apiClient: ApiClient){}

    async getToken(): Promise<string>{
     const response =  await this.apiClient.post('/auth',{'Content-Type': 'application/json'}, {'username': 'admin', 'password': 'password123'});
     const token = await response.token as string;
     return token;
    }
    async createBooking<bookingDetails>(bookingdetails: bookingDetails)
    {
        const response = await this.apiClient.post('/booking', {Accept: `${token}`, }, bookingdetails);
        return response;
    }
    async getBooking<bookingDetails>(id: string): Promise<JSON>
    {
        const response = await this.apiClient.get(`/booking/${id}`, {Accept: `${token}`});
        return response as JSON;
    }

}