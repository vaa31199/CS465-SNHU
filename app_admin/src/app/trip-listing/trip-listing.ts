import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';

import { TripData } from '../services/trip-data';
// import { Trip } from '../models/trip'; 
import { trips } from '../data/trips'; // Whenever this import statement and its method are uncommented, the display works?

import { Router } from '@angular/router';

@Component({
  imports: [CommonModule, TripCard],
  providers: [TripData],
  selector: 'app-trip-listing',
  standalone: true,
  styleUrl: './trip-listing.css',
  templateUrl: './trip-listing.html',
})

export class TripListing implements OnInit {
  
  // trips!: Trip[]; 
  trips: Array<any> = trips; // Whenever I uncomment this method, the display works correctly?
  message: string = '';
  
  constructor(
    private tripData: TripData,
    private router: Router) {
    console.log('trip-listing constructor');
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  private getStuff(): void {
    this.tripData.getTrips()
      .subscribe({
        next: (value:any) => {
          this.trips = value;
          if(value.length > 0) {
            this.message = 'There are ' + value.length + ' trips available.';
          } else {
            this.message = 'There are no trips available.';
          }
          console.log(this.message);
        },
        error: (error: any) => {
          console.log('Error: ' + error);
        }
      })
  }

  ngOnInit(): void {
    console.log('ngOnInit');
    this.getStuff();
  }
}
