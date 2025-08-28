import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  Renderer2,
  inject,
  input,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Directive({
  selector: '[appPartialLinkActive]',
})
export class PartialLinkActiveDirective implements OnInit, OnDestroy {
  readonly basePath = input<string>('', { alias: 'appPartialLinkActive' });

  private readonly element = inject(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly router = inject(Router);

  private readonly destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe((event) => {
        this.updateActiveState(event.url);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private updateActiveState(url: string): void {
    const arrayUrl = url.split('/');
    const arrayBasePath = this.basePath().split('/');
    const indexUrl = 2;
    const indexBasePath = 1;
    const isActive =
      arrayUrl.at(-indexUrl) === arrayBasePath.at(-indexBasePath);

    if (isActive) {
      this.renderer.addClass(this.element.nativeElement, 'active');
    } else {
      this.renderer.removeClass(this.element.nativeElement, 'active');
    }
  }
}
