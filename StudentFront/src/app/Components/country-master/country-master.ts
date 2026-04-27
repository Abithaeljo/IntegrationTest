import { Component,OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CountryService } from '../../Services/country-service';
import { CommonModule } from '@angular/common';
import { Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-country-master',
    imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './country-master.html',
  styleUrl: './country-master.css',
})
export class CountryMaster implements OnInit {
@Output() closeModal = new EventEmitter<void>();

close() {
  this.closeModal.emit();
}
  countryForm!: FormGroup;
  countries: any[] = [];
  isEdit = false;
  editId!: number;
  
  

  constructor(private fb: FormBuilder, private service: CountryService) {}

   ngOnInit() {
  this.countryForm = this.fb.group({
    name: ['', Validators.required],        // ✅ change
    sortOrder: ['', Validators.required]
  });

  this.service.countries$.subscribe(res => {
    this.countries = res;
  })

  this.service.loadCountries();
}

  save() {
    if (this.countryForm.invalid) return;

    if (this.isEdit) {
      this.service.updateCountry( this.editId.toString(), this.countryForm.value );
      alert('Country Updated ✅');
    } else {
      this.service.addCountry(this.countryForm.value);
      alert('Country Added ✅');
      console.log(this.countryForm.value);
    }

    this.reset();
    this.service.loadCountries();
  }

  edit(c: any) {
  this.countryForm.patchValue({
    name: c.name,
    sortOrder: c.sortOrder
  });
  this.editId = c.id;
  this.isEdit = true;
}
delete(id: string) {
  this.service.deleteCountry(id);
  alert('Country Deleted ✅');
}

  reset() {
    this.countryForm.reset();
    this.isEdit = false;
  }
  
}
//This is a CountryMaster component in Angular that allows users to manage a list of countries. It includes a form for adding and editing countries, and displays the list of existing countries. The component interacts with a CountryService to perform CRUD operations on the country data. It also emits an event to close the modal when needed.