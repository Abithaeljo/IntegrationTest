import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentMgmt } from './student-mgmt';

describe('StudentMgmt', () => {
  let component: StudentMgmt;
  let fixture: ComponentFixture<StudentMgmt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentMgmt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentMgmt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
