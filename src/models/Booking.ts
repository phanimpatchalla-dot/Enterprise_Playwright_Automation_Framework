export interface bookingDates {
        checkin : string,
        checkout : string    };
export interface bookingDetails  
         {firstname : string,
          lastname : string,
    totalprice : number,
    depositpaid : boolean,
    bookingdates : bookingDates,
    additionalneeds : string };