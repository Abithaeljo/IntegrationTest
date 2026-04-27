import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
   private api = 'https://localhost:7232/api/country';

    private countriesSubject = new BehaviorSubject<any[]>([]);
  countries$ = this.countriesSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadCountries();
  }

  loadCountries() {
    this.http.get<any[]>(this.api).subscribe(data => {
      this.countriesSubject.next(data);
    });
  }

  addCountry(data: any) {
    this.http.post(this.api, data).subscribe(() => this.loadCountries());
  }

  updateCountry(id: string, data: any) {
    this.http.patch(`${this.api}/${id}`, data).subscribe(() => this.loadCountries());
  }

  deleteCountry(id: string) {
    this.http.delete(`${this.api}/${id}`).subscribe(() => this.loadCountries());
  }
  
}
// This is a CountryService class that provides methods to interact with a backend API for managing countries. It includes methods to load all countries, add a new country, update an existing country, and delete a country. The service uses a BehaviorSubject to maintain the current list of countries and allows components to subscribe to changes in the country data. Each method makes an HTTP request to the corresponding API endpoint and refreshes the country list upon completion.