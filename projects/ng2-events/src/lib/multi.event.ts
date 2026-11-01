import { Injectable, DOCUMENT, inject } from '@angular/core';

import { MyEventManagerPlugin } from './event-manager-plugin';

/**
 * Register multiple event listeners
 *
 * Usage:
 * ```
 * <button (multi.focus,select)="foo($event)"></button>
 * ```
 */
@Injectable()
export class MultiEventPlugin extends MyEventManagerPlugin {
  constructor() {
    const doc = inject<Document>(DOCUMENT);

    super(doc);
  }

  supports(eventName: string): boolean {
    return eventName.indexOf('multi.') === 0;
  }

  addEventListener(
    element: HTMLElement,
    eventName: string,
    handler: () => void,
  ): () => void {
    const eventNames = eventName.slice(6).split(',');

    const eventListeners = eventNames.map((x) =>
      this.manager.addEventListener(element, x, handler),
    );

    return () => {
      eventListeners.forEach((x) => x());
    };
  }
}
