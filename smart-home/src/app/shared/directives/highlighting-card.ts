import {
  Directive,
  ElementRef,
  Renderer2,
  effect,
  inject,
  input,
} from '@angular/core';

@Directive({
  selector: '[appHighlightingCard]',
  standalone: true,
})
export class HighlightingCard {
  readonly state = input<boolean | null>(false, {
    alias: 'appHighlightingCard',
  });
  private readonly el = inject(ElementRef);
  private readonly renderer = inject(Renderer2);

  constructor() {
    effect(() => {
      this.updateHighlighting(this.state() ?? false);
    });
  }

  private updateHighlighting(isActive: boolean): void {
    if (isActive) {
      this.renderer.setStyle(
        this.el.nativeElement,
        'color',
        'var(--color1000)',
      );
    } else {
      this.renderer.setStyle(this.el.nativeElement, 'color', 'var(--color50)');
    }
  }
}
