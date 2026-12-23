import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
  AsyncValidatorFn,
  AbstractControl,
} from '@angular/forms';
import { GymAppService } from '../../../MyServices/gym-app.service';
import { ActivatedRoute, Router } from '@angular/router';
import { GymAppUser } from '../../../Models/gym-app';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { registerLocaleData } from '@angular/common';

@Component({
  selector: 'app-create-registration',
  templateUrl: './create-registration.component.html',
  styleUrls: ['./create-registration.component.css'],
})
export class CreateRegistrationComponent implements OnInit {
  packages: string[] = ['Monthly', 'Quartely', 'Half-Yearly', 'Anually'];
  gender: string[] = ['Male', 'Female', 'Others'];
  userIdToUpdate!: string;
  registerForm!: FormGroup;
  isUpdate: boolean = false;
  constructor(
    private _fb: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private gymService: GymAppService
  ) {}

  ngOnInit(): void {
    const emailExistsValidator = (http: HttpClient): AsyncValidatorFn => {
      return (
        control: AbstractControl<any, any>
      ): Observable<{ [key: string]: any } | null> => {
        // Adjust the URL to match your backend API endpoint for checking username existence
        return this.http
          .get<any>(`http://localhost:3000/gymEnquiry`, {
            params: { email: control.value },
          })
          .pipe(
            map((response) => {
              console.log(response);
              // If the username exists on the server, return an error object
              return response ? { emailExists: true } : null;
            })
          );
      };
    };

    this.registerForm = this._fb.group({
      id: [''],
      firstName: ['', [Validators.required]],
      lastName: ['', Validators.required],
      email: [
        '',
        [Validators.required, Validators.email],
        [emailExistsValidator(this.http)],
      ],
      mobile: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{10}$'), // Assumes 10-digit mobile number
        ],
      ],
      weight: [''],
      height: [''],
      bmi: [''],
      bmiResult: [''],
      gender: ['', Validators.required],
      trainerReq: ['', Validators.required],
      packages: ['', Validators.required],
      enquiryDate: ['', Validators.required],
    });

    //Using FormControl instance, accessing the data from FormGroup instance
    // this.registerForm = new FormGroup({
    //   firstName: new FormControl('', [Validators.required]),
    //   lastName: new FormControl('', [Validators.required]),
    //   email: new FormControl('', [Validators.required, Validators.email]),
    // });

    // This event is emitted when height input of the form controls within the FormGroup
    //  changes its value.

    this.registerForm.controls['height'].valueChanges.subscribe({
      next: (value) => {
        if (value) {
          this.calculateBmi(value);
        } else {
          this.registerForm.controls['bmi'].patchValue('');
          this.registerForm.controls['bmiResult'].patchValue('');
        }
      },
      error(err) {
        console.log(err);
      },
    });

    //This is used to get the id of the Route from RouterLink.
    this.activatedRoute.params.subscribe((value) => {
      this.userIdToUpdate = value['id'];
      this.getUserDetails(this.userIdToUpdate);
    });
  }

  onFormSubmit() {
    console.log(this.registerForm.value);
    if (this.registerForm.valid) {
      if (!this.isUpdate) {
        this.gymService.postRegistration(this.registerForm.value).subscribe({
          next: (result) => {
            alert('User details saved successfully');
            this.registerForm.reset();
            this.router.navigate(['list']);
          },
        });
      } else {
        this.gymService
          .updateRegisterUser(
            this.registerForm.value.id,
            this.registerForm.value
          )
          .subscribe((userData) => {
            alert('User details saved successfully');
            this.registerForm.reset();
            this.router.navigate(['list']);
          });
      }
    }
  }

  calculateBmi(heightValue: number) {
    const weight = this.registerForm.value['weight'];
    const height = heightValue;
    const bmi = weight / (height * height);
    this.registerForm.controls['bmi'].patchValue(bmi);
    switch (true) {
      case bmi < 18.5:
        this.registerForm.controls['bmiResult'].patchValue('Under Weight');
        break;
      case bmi >= 18.5 && bmi < 25:
        this.registerForm.controls['bmiResult'].patchValue('Normal');
        break;
      case bmi >= 25 && bmi < 30:
        this.registerForm.controls['bmiResult'].patchValue('Over Weight');
        break;
      default:
        this.registerForm.controls['bmiResult'].patchValue('Obesity');
        break;
    }
  }

  getUserDetails(id: string) {
    this.gymService.getRegisteredUserData(id).subscribe((result) => {
      this.isUpdate = true;
      this.registerForm.patchValue(result);
    });
  }

  //Calling custom getter functions for reactive forms validations
  getError(control: any) {
    // console.log(this.registerForm);
    return this.registerForm.controls[control]?.['errors'];
    //this.registerForm.get(control)?.errors;
    //this.registerForm.get(control)?.touched;
    //this.registerForm.get(control)?.hasError('required');
  }

  //Calling getter() to check touched or not
  getTouched(control: any) {
    return this.registerForm.controls[control]?.['touched'];
  }
}
