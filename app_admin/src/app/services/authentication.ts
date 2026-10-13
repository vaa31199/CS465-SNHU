import { Inject, Injectable } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripData } from '../services/trip-data';

@Injectable({
    providedIn: 'root'
})
export class Authentication {
    // Set up storage and service access
    constructor(
        @Inject(BROWSER_STORAGE) private storage: Storage,
        private tripData: TripData
    ) { }

    // Variable to handle Authentication Reponses
    authResp: AuthResponse = new AuthResponse;

    // Get the token from Storage.
    public getToken(): string {
        let out: any;
        out = this.storage.getItem('travlr-token');

        if(!out) {
            return '';
        }
        return out;
    }

    // Save Token to Storage
    public saveToken(token: string): void {
        this.storage.setItem('travlr-token', token);
    }

    // Logout of the applcation, remove JWT from storage
    public logout(): void {
        this.storage.removeItem('travlr-token');
    }

    // boolean to determine if token is still valid
    public isLoggedIn(): boolean {
        const token: string = this.getToken();
        if(token) {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.exp > (Date.now() / 1000);
        } else {
            return false;
        }
    }

    // Retrieve current user.
    public getCurrentUser(): User {
        const token: string = this.getToken();
        const { email, name } = JSON.parse(atob(token.split('.')[1]));
        return { email, name } as User;
    }

    // Login method.
    public login(user: User, passwd: string): void {
        this.tripData.login(user, passwd)
            .subscribe({
                next: (value:any) => {
                    if(value) {
                        console.log(value);
                        this.authResp = value;
                        this.saveToken(this.authResp.token);
                    }
                },
                error: (error: any) => {
                    console.log('Error: ' + error);
                }
            })
    }

    // Register method.
    public register(user: User, passwd: string): void {
        this.tripData.register(user, passwd)
            .subscribe({
                next: (value:any) => {
                    if(value) {
                        console.log(value);
                        this.authResp = value;
                        this.saveToken(this.authResp.token);
                    }
                },
                error: (error: any) => {
                    console.log('Error: ' + error);
                }
            })
    }
}