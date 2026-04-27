import { Component } from '@angular/core';
import {  OnInit,ViewChild,ElementRef } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { StudentService } from '../../Services/student-service';
import { CountryService } from '../../Services/country-service';  
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { CountryMaster } from '../country-master/country-master';
@Component({
  selector: 'app-student-mgmt',
    imports: [CommonModule,ReactiveFormsModule,CountryMaster],

  templateUrl: './student-mgmt.html',
  styleUrl: './student-mgmt.css',
})
export class StudentMgmt implements OnInit {
openCountry = false;
  studentForm!: FormGroup;
  students: any[] = [];
  countries: any[] = [];
  isEditMode = false;
  editId!: string;

  @ViewChild('nameInput') nameInput!: ElementRef;

  constructor(
    private fb: FormBuilder,
    private service: StudentService,
    private countryService: CountryService
  ) {}

  ngOnInit() {
  this.initForm();
  this.loadStudents();

  this.countryService.countries$.subscribe((data: any[]) => {
  this.countries = data;
});
}
 initForm() {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      dob: ['', Validators.required],
      country: ['', Validators.required],
      gender: ['', Validators.required],
      isIndian: [false]
    });
  }

  loadStudents() {
    this.service.getStudents().subscribe(res => {
      this.students = res;
    });
  }

  saveStudent() {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    if (this.isEditMode) {
      this.service.updateStudent(this.editId, this.studentForm.value)
        .subscribe(() => {
          alert('Updated Successfully ✅');
          this.afterSave();
        });
    } else {
      this.service.addStudent(this.studentForm.value)
        .subscribe(() => {
          alert('Saved Successfully ✅');
          this.afterSave();
        });
    }
  }

  editStudent(s: any) {
    this.studentForm.patchValue(s);
    this.editId = s.id;
    this.isEditMode = true;
  }

  deleteStudent(id: string) {
    if (confirm('Delete this student?')) {
      this.service.deleteStudent(id).subscribe(() => {
        alert('Deleted Successfully ✅');
        this.loadStudents();
      });
    }
  }

  afterSave() {
    this.resetForm();
    this.loadStudents();
  }

  resetForm() {
    this.studentForm.reset();
    this.isEditMode = false;
  }

  get f() {
    return this.studentForm.controls;
  }
}
// This is a StudentMgmt component in Angular that provides functionality to manage students. It includes a form for adding and editing student details, and displays a list of existing students. The component interacts with a StudentService to perform CRUD operations on the student data, and also uses a CountryService to fetch the list of countries for the country dropdown in the form. The component handles form validation and provides user feedback through alerts.
