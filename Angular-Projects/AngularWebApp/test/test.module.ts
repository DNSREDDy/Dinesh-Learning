import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestComponent } from './test/test.component';

//To create a module, ng g m ModuleName
//To create a component under this module,
// ng g c FolderName/ComponentName --module = ModuleName
//In exports, Define the components that you want to use in other modules.
//Imclude this module in Declarations and imports of other modules Where you want to use these module


@NgModule({
  declarations: [
    TestComponent
  ],
  imports: [
    CommonModule
  ],
  exports:[
    //We are exporting the components, directives ..etc of this module to others to make use of it.
    TestComponent
  ],
  bootstrap:[
    TestComponent
  ]
})
export class TestModule { }
