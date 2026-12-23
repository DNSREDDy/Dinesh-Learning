import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

//The main.ts file  entry point of the application  and creates a browser environment for the
// application to run, and, along with this, it also calls a function called bootstrapModule,
//which bootstraps the application.
// main.ts file tells us that which module to load initially. That module have to mension in the
// bootstrapModule().

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch((err) => console.error(err));

// package.json : which libraries are req to run this application.
// dependencies : when downloading this project, these are the required library files need to install.(installed with npm install)
// devdependencies : req when developing. not for live

//angular.json: This having settings which are required to run Angular Application.
// index : Which html file has to load when opening an application.
// main  : Entry point to the App.
