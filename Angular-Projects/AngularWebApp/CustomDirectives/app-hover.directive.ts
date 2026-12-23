import {
  Directive,
  HostBinding,
  ElementRef,
  Renderer2,
  HostListener,
} from '@angular/core';

@Directive({
  selector: '[appAppHover]',
})
export class AppHoverDirective {
  constructor(private element: ElementRef, private rederer: Renderer2) {}

  @HostBinding('value') inputValue: string = 'hey';

  @HostListener('input')
  onInput() {
    this.inputValue = this.element.nativeElement.value;
    console.log(this.inputValue);
  }
}