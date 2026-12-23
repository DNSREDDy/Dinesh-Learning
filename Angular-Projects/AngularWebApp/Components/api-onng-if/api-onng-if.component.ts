import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-api-onng-if',
  templateUrl: './api-onng-if.component.html',
  styleUrls: ['./api-onng-if.component.css'],
})
export class ApiOnngIfComponent {
  constructor(private http: HttpClient) {}
  product: any | null = null;
  buttonCount: number = 1;
  buttonText: string = 'Description';
  thenBlock: TemplateRef<any> | null = null;
  @ViewChild('preview', { static: true }) preview: TemplateRef<any> | null =
    null;
  @ViewChild('description', { static: true })
  description: TemplateRef<any> | null = null;

  GetData(id: number) {
    this.http
      .get(`http://fakestoreapi.com/products/${id}`)
      .subscribe((data) => (this.product = data));
    // fetch(`http://fakestoreapi.com/products/${id}`)
    // .then(response => response.json())
    // .then(data => {
    //  // console.log(data);
    //   this.product = data;
    //})
  }

  ngOnInit() {
    this.thenBlock = this.preview;
    //console.log(this.thenBlock?.elementRef.nativeElement +"" + this.preview?.elementRef.nativeElement);
    this.GetData(this.buttonCount);
  }

  ButtonToggle() {
    this.thenBlock =
      this.thenBlock == this.preview ? this.description : this.preview;
    this.buttonText =
      this.buttonText == 'Description' ? 'Preview' : 'Description';
  }
  OnNextClick() {
    this.buttonCount++;
    this.GetData(this.buttonCount);
  }

  OnPreviousClick() {
    this.buttonCount--;
    this.GetData(this.buttonCount);
  }
}
