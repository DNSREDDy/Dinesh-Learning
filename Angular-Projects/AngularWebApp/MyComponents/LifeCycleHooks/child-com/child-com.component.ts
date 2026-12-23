import { Component, OnChanges, SimpleChanges,Input,OnInit, DoCheck, ViewChild } from '@angular/core';

@Component({
  selector: 'app-child-com',
  templateUrl: './child-com.component.html',
  styleUrls: ['./child-com.component.css']
})
export class ChildComComponent implements OnChanges ,OnInit, DoCheck {

  @Input() cData:any="Constructor data";
  //ngOnChanges() : executed when prent component data is passing to child component and
  //                parent component data is changed without changing its reference. and 
  //                ngOnChanges is not executed in parent.

  @Input() cMobiles:any;

constructor(){
  // Initially,constructor() is called before ngOnInit() and The dat received by child component 
  // from parent component is not available at the time constructor calling.
  //It is primarily used for intializing tasks, Dependency Injection.
  //Eg: constructor( private _fb:FormBuilder , private activatedRoute:ActivatedRoute,
  //               private router:Router,private http:HttpClient, private gymService:GymAppService){ }
  console.log(`Constructor called ${this.cData}`);
}


ngOnInit(): void {
  //ngOninit() called after constructor() and after receiving data from parent. 
  //This is where you can perform complex initialization tasks Fetch data, set up subscriptions..etc.
  console.log(`ngOnInit() called ${this.cData}`);
}

  ngOnChanges(changes: SimpleChanges) {
    //called when passing data from parent ==> child or its reference changed.
    //Here, 1st statement called for every change. Its variable point out location changed.
   console.log(`Message has changed to ${changes['cData'].currentValue}`);
   //2nd statement called only initially and not change for every time. because, reference is same.
   //just adding elements. Its variable point out location remains constant.
   // arrays and objects point to a constant location in memory.
   console.log(`ngOnchnages Mobiles Called.`);
  }

ngDoCheck() {
  //When we are passing the data from parent to child, The changes in Parent data will results
  // in child data.
  //At the time of updating the data in child component, Is there any need to write a custom logic 
  //will use ngOnChanges() , ngDoCheck();
  //ngDoCheck() called in both child(),Parent()
  console.log(`ngDoChack() called ${this.cMobiles}`);
}
}


