import { Component } from "@angular/core";

@Component({
    selector:'app-login',//how a component is accessed and used in a page
     template: `
     <div class="container">
     <div class="login">
     <h2><span class = "bi bi-person">{{title}}</span></h2>
     <dl>
     <dt>User Name</dt>
     <dd><input type = "text" class="form-control"></dd>    
     <dt>Password</dt>
     <dd><input type = "password" class="form-control"></dd>
     </dl>
     <button class="btn btn-primary">Login</button>
     </div>
     </div>
     `,
     styles:['button{background-color:red}']
})
//We have to import a component.
//will use that component as a decorator to have the component behaviour for this class.
export class LoginComponent
//class is prefixed with export to make use of this class outside
{
 title:string = 'User Login';  
}
