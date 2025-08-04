import type { OnDestroy, OnInit } from '@angular/core';
import { ElementRef, input, Renderer2 } from '@angular/core';
import { Directive, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NavigationEnd } from '@angular/router';
import { Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';

@Directive({
  selector: '[appPartialLinkActive]',
})
export class PartialLinkActiveDirective implements OnInit, OnDestroy {
  readonly basePath = input<string>('', { alias: 'appPartialLinkActive' });

  private readonly element = inject(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly router = inject(Router);

  private readonly destroy$ = new Subject<void>();

  ngOnInit() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe((event) => {
        this.updateActiveState(event.url);
      });
  }

  private updateActiveState(url: string): void {
    const isActive = url.startsWith(this.basePath());

    if (isActive) {
      this.renderer.addClass(this.element.nativeElement, 'active');
    } else {
      this.renderer.removeClass(this.element.nativeElement, 'active');
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
