/* eslint-disable max-lines */
/* eslint-disable max-lines-per-function */
import {
  Card,
  Dashboards,
  Data,
  Item,
  ItemDevice,
  SaveDevice,
  Tab,
} from '../types/types';
import { catchError, concatMap, of, pipe, switchMap, tap } from 'rxjs';
import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { DataApi } from '../services/data-api';
import { Edit } from '../services/edit';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

type DashboardState = {
  dashboards: Dashboards[];
  dataTabs: Data | null;
  currentDashboardTitle: string | null;
  currentDashboardId: string | null;
  editMode: boolean;
  loading: boolean;
  error: string | null;
  editDevices: ItemDevice[];
  currentTab: string | null;
  currentTabTitle: string | null;
  idEditCard: string | null;
  isInitial: boolean;
  createDashboardId: string | null;
  originDashboard: Dashboards | null;
  originTabs: Data | null;
  activeTabIndex: number | null;
};

const initialState: DashboardState = {
  dashboards: [],
  dataTabs: null,
  currentDashboardTitle: null,
  currentDashboardId: null,
  editMode: false,
  loading: false,
  error: null,
  currentTab: null,
  currentTabTitle: null,
  editDevices: [],
  idEditCard: null,
  isInitial: true,
  createDashboardId: null,
  originDashboard: null,
  originTabs: null,
  activeTabIndex: null,
};

export const Store = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(
    ({ currentTab, dataTabs, idEditCard, dashboards, createDashboardId }) => ({
      editCard: computed(() => {
        const tabs = dataTabs();
        if (!tabs?.tabs) return null;
        return tabs.tabs
          .find((element: Tab) => element.id === currentTab())
          ?.cards.find((element: Card) => element.id === idEditCard());
      }),
      uniqueDashboard: computed(() =>
        dashboards().some((element) => element.id === createDashboardId()),
      ),
    }),
  ),
  withMethods((store, apiService = inject(DataApi), edit = inject(Edit)) => ({
    toggleDevices(id: string, state: boolean): void {
      const tabs = structuredClone(store.dataTabs());
      const device = tabs?.tabs
        .flatMap((tab: Tab) => tab.cards)
        .flatMap((card: Card) => card.items)
        .find((item: Item) => item.id === id);

      if (device) {
        device.state = state;
      }

      patchState(store, { dataTabs: tabs });
    },
    cancelEditDashboard(): void {
      const originDashboard = store.originDashboard();
      const originTabs = store.originTabs();
      const dashboards = store
        .dashboards()
        .map((element) => {
          if (element.id === store.currentDashboardId()) {
            return originDashboard;
          }
          return element;
        })
        .filter((element): element is Dashboards => element !== null);

      patchState(store, {
        currentDashboardTitle: originDashboard?.title,
        dashboards,
        originTabs: null,
        originDashboard: null,
        dataTabs: originTabs,
      });
    },
    editDashboard(): void {
      const foundDashboard = store
        .dashboards()
        .find((element) => element.id === store.currentDashboardId());

      const originDashboard: Dashboards = {
        id: foundDashboard?.id ?? '',
        title: foundDashboard?.title ?? '',
        icon: foundDashboard?.icon ?? '',
      };

      const originTabs = structuredClone(store.dataTabs());
      patchState(store, { originTabs, originDashboard });
    },
    addNewCard(name: string): void {
      const card = {
        id: `${Date.now()}`,
        title: '',
        layout: name,
        items: [],
      };
      const tabs = structuredClone(store.dataTabs());
      if (!tabs?.tabs) return;

      const index = tabs.tabs.findIndex(
        (element) => element.id === store.currentTab(),
      );

      tabs.tabs[index].cards.push(card);

      patchState(store, { dataTabs: tabs });
    },
    addNewTab(name: string): void {
      const tadId = name.toLocaleLowerCase().split(' ').join('-');
      const tabs = structuredClone(store.dataTabs());
      tabs?.tabs.push({
        id: tadId + Date.now(),
        title: name,
        cards: [],
      });

      patchState(store, { dataTabs: tabs });
    },
    deleteTab(id: string | null): void {
      const one = 1;
      const zero = 0;
      const tabs = structuredClone(store.dataTabs());
      tabs?.tabs.splice(
        tabs.tabs.findIndex((element) => element.id === id),
        one,
      );

      patchState(store, {
        dataTabs: tabs,
        currentTabTitle: tabs?.tabs[zero].title,
        currentTab: tabs?.tabs[zero].id,
        activeTabIndex: zero,
      });
    },
    updateCard(data: {
      id: string;
      title: string;
      devices: SaveDevice[];
    }): void {
      const tabs = structuredClone(store.dataTabs());
      const card = tabs?.tabs
        .find((element) => element.id === store.currentTab())
        ?.cards.find((element) => element.id === data.id);

      if (card) {
        card.title = data.title;
        const oldDevices = new Set(
          data.devices
            .filter((element) => !element.status)
            .map((element) => element.id),
        );
        const newDevices = data.devices
          .filter((element) => element.status)
          .map(
            (element) =>
              store
                .editDevices()
                .find((item: ItemDevice) => item.id === element.id) ?? element,
          );
        card.items = [
          ...card.items.filter((element) => oldDevices.has(element.id)),
          ...newDevices,
        ];
      }

      patchState(store, { dataTabs: tabs });
    },
    deleteCard(id: string): void {
      const ZERO = 0;
      const ONE = 1;
      const tabs = structuredClone(store.dataTabs());
      const card = tabs?.tabs
        .find((element) => element.id === store.currentTab())
        ?.cards.findIndex((element) => element.id === id);

      tabs?.tabs
        .find((element) => element.id === store.currentTab())
        ?.cards.splice(card ?? ZERO, ONE);

      patchState(store, { dataTabs: tabs });
    },
    updateCreateDashboardId(id: string): void {
      patchState(store, { createDashboardId: id });
    },
    openEditCard(idEditCard: string): void {
      patchState(store, { idEditCard });
    },
    updateIsInitial(): void {
      patchState(store, { isInitial: false });
    },
    updateActiveTabIndex(index: number): void {
      patchState(store, { activeTabIndex: index });
    },
    updateActiveTabIndexPlus(): void {
      const one = 1;
      const zero = 0;
      patchState(store, {
        activeTabIndex: store.activeTabIndex() ?? zero + one,
      });
    },
    updateActiveTabIndexMinus(): void {
      const one = 1;
      const zero = 0;
      patchState(store, {
        activeTabIndex: store.activeTabIndex() ?? zero - one,
      });
    },
    updateCurrentDashboardTittle(currentDashboardTitle: string | null): void {
      patchState(store, { currentDashboardTitle });
    },
    updateCurrentDashboard(currentDashboardId: string | null): void {
      patchState(store, { currentDashboardId });
    },
    updateCurrentTab(currentTab: string | null): void {
      patchState(store, { currentTab });
    },
    updateCurrentTabTitle(currentTabTitle: string | null): void {
      patchState(store, { currentTabTitle });
    },
    setIsLoading(isLoading: boolean): void {
      patchState(store, { loading: isLoading });
    },
    moveTabRight(): void {
      const tabs = structuredClone(store.dataTabs());
      if (!tabs?.tabs) return;

      const FIRST_INDEX = 0;
      const NEXT_INDEX = 1;
      const AFTER_NEXT_INDEX = 2;

      const index = tabs.tabs.findIndex(
        (element) => element.id === store.currentTab(),
      );

      const result = [
        ...tabs.tabs
          .slice(FIRST_INDEX, index)
          .map((element) => structuredClone(element)),
        structuredClone(tabs.tabs[index + NEXT_INDEX]),
        structuredClone(tabs.tabs[index]),
        ...tabs.tabs
          .slice(index + AFTER_NEXT_INDEX)
          .map((element) => structuredClone(element)),
      ];

      patchState(store, { dataTabs: { ...tabs, tabs: result } });
    },
    moveCardPlus(id: string): void {
      const tabs = structuredClone(store.dataTabs());
      if (!tabs?.tabs) return;

      const FIRST_INDEX = 0;
      const NEXT_INDEX = 1;
      const AFTER_NEXT_INDEX = 2;

      const currentTab = tabs.tabs.find(
        (element: Tab) => element.id === store.currentTab(),
      );

      if (!currentTab?.cards) return;

      const index =
        currentTab.cards.findIndex((element) => element.id === id) ||
        FIRST_INDEX;

      currentTab.cards = [
        ...currentTab.cards
          .slice(FIRST_INDEX, index)
          .map((element) => structuredClone(element)),
        structuredClone(currentTab.cards[index + NEXT_INDEX]),
        structuredClone(currentTab.cards[index]),
        ...currentTab.cards
          .slice(index + AFTER_NEXT_INDEX)
          .map((element) => structuredClone(element)),
      ];

      patchState(store, { dataTabs: tabs });
    },
    moveCardMinus(id: string): void {
      const tabs = structuredClone(store.dataTabs());
      if (!tabs?.tabs) return;

      const FIRST_INDEX = 0;
      const PREV_INDEX = 1;

      const currentTab = tabs.tabs.find(
        (element: Tab) => element.id === store.currentTab(),
      );

      if (!currentTab?.cards) return;

      const index =
        currentTab.cards.findIndex((element) => element.id === id) ||
        FIRST_INDEX;

      currentTab.cards = [
        ...currentTab.cards
          .slice(FIRST_INDEX, index - PREV_INDEX)
          .map((element) => structuredClone(element)),
        structuredClone(currentTab.cards[index]),
        structuredClone(currentTab.cards[index - PREV_INDEX]),
        ...currentTab.cards
          .slice(index + PREV_INDEX)
          .map((element) => structuredClone(element)),
      ];

      patchState(store, { dataTabs: tabs });
    },
    editCurrentTab(title: string | null): void {
      const tabs = structuredClone(store.dataTabs());
      const foundTab = tabs?.tabs.find(
        (element: Tab) => element.id === store.currentTab(),
      );
      if (foundTab) {
        foundTab.title = title ?? '';
      }
      patchState(store, { currentTabTitle: title, dataTabs: tabs });
    },
    moveTabLeft(): void {
      const tabs = structuredClone(store.dataTabs());
      if (!tabs?.tabs) return;

      const FIRST_INDEX = 0;
      const PREV_INDEX = 1;

      const index = tabs.tabs.findIndex(
        (element) => element.id === store.currentTab(),
      );

      const result = [
        ...tabs.tabs
          .slice(FIRST_INDEX, index - PREV_INDEX)
          .map((element) => structuredClone(element)),
        structuredClone(tabs.tabs[index]),
        structuredClone(tabs.tabs[index - PREV_INDEX]),
        ...tabs.tabs
          .slice(index + PREV_INDEX)
          .map((element) => structuredClone(element)),
      ];

      patchState(store, { dataTabs: { ...tabs, tabs: result } });
    },
    getDevices: rxMethod(
      pipe(
        tap(() => {
          patchState(store, { loading: true });
        }),
        switchMap(() =>
          apiService.getDevices().pipe(
            tap((data) => {
              patchState(store, { editDevices: data, loading: false });
            }),
            catchError((error: unknown) => {
              const errorMessage =
                error instanceof Error ? error.message : 'Unknown error';
              patchState(store, { error: errorMessage, loading: false });
              return of(null);
            }),
          ),
        ),
      ),
    ),
    deleteDashboard: rxMethod<string>(
      pipe(
        tap(() => {
          patchState(store, { loading: true });
        }),
        switchMap((id) =>
          apiService.deleteDashboard(id).pipe(
            switchMap(() =>
              apiService.getDashboards().pipe(
                switchMap((dashboards) => {
                  const zero = 0;
                  const currentDashboardTitle = dashboards[zero]?.title || null;
                  const currentDashboardId = dashboards[zero]?.id || null;

                  patchState(store, {
                    dashboards,
                    currentDashboardTitle,
                    currentDashboardId,
                  });

                  if (currentDashboardId !== null) {
                    return apiService.getTabById(currentDashboardId).pipe(
                      tap((data) => {
                        const firstTab = data.tabs[zero];
                        patchState(store, {
                          dataTabs: data,
                          currentTabTitle: firstTab.title,
                          currentTab: firstTab.id,
                          loading: false,
                        });
                      }),
                      catchError((error: unknown) => {
                        const errorMessage =
                          error instanceof Error
                            ? error.message
                            : 'Unknown error';
                        patchState(store, {
                          error: errorMessage,
                          loading: false,
                        });
                        return of(null);
                      }),
                    );
                  }

                  patchState(store, { loading: false });
                  return of(null);
                }),
                catchError((error: unknown) => {
                  const errorMessage =
                    error instanceof Error ? error.message : 'Unknown error';
                  patchState(store, { error: errorMessage, loading: false });
                  return of(null);
                }),
              ),
            ),
            catchError((error: unknown) => {
              const errorMessage =
                error instanceof Error ? error.message : 'Unknown error';
              patchState(store, { error: errorMessage, loading: false });
              return of(null);
            }),
          ),
        ),
      ),
    ),
    createDashboard: rxMethod<Omit<Dashboards, 'tabs'>>(
      pipe(
        tap(() => {
          patchState(store, { loading: true });
        }),
        switchMap((dashboard) =>
          apiService.createDashboard(dashboard).pipe(
            switchMap(() =>
              apiService.getDashboards().pipe(
                tap((data) => {
                  patchState(store, {
                    dashboards: data,
                    currentDashboardId: dashboard.id,
                    currentDashboardTitle: dashboard.title,
                    currentTabTitle: null,
                    currentTab: null,
                    loading: false,
                  });
                }),
                catchError((error: unknown) => {
                  const errorMessage =
                    error instanceof Error ? error.message : 'Unknown error';
                  patchState(store, { error: errorMessage, loading: false });
                  return of(null);
                }),
              ),
            ),
            catchError((error: unknown) => {
              const errorMessage =
                error instanceof Error ? error.message : 'Unknown error';
              patchState(store, { error: errorMessage, loading: false });
              return of(null);
            }),
          ),
        ),
      ),
    ),
    getTabById: rxMethod<string>(
      pipe(
        tap(() => {
          patchState(store, { loading: true });
        }),
        switchMap((id) =>
          apiService.getTabById(id).pipe(
            tap((data) => {
              const zero = 0;
              const tab = { id: null, title: null };
              const tabs = data.tabs[zero] ?? tab;
              const { id: tabId = null, title = null } = tabs;

              patchState(store, {
                dataTabs: data,
                currentTabTitle: title,
                currentTab: tabId,
                currentDashboardId: id,
                loading: false,
                isInitial: false,
              });
            }),
            catchError((error: unknown) => {
              const errorMessage =
                error instanceof Error ? error.message : 'Unknown error';
              patchState(store, { error: errorMessage, loading: false });
              return of(null);
            }),
          ),
        ),
      ),
    ),
    saveEditData: rxMethod(
      pipe(
        tap(() => {
          patchState(store, { loading: true });
        }),
        switchMap(() =>
          apiService
            .saveDashboard(store.currentDashboardId() ?? '0', store.dataTabs())
            .pipe(
              tap(() => {
                edit.closeEditMode();

                patchState(store, {
                  originDashboard: null,
                  originTabs: null,
                  loading: false,
                });
              }),
              catchError((error: unknown) => {
                const errorMessage =
                  error instanceof Error ? error.message : 'Unknown error';
                patchState(store, { error: errorMessage, loading: false });
                return of(null);
              }),
            ),
        ),
      ),
    ),
    toggleDeviceServer: rxMethod<{ id: string; state: boolean }>(
      pipe(
        concatMap((data) =>
          apiService.toggleDevice(data.id, data.state).pipe(
            catchError((error: unknown) => {
              const errorMessage =
                error instanceof Error ? error.message : 'Unknown error';
              const tabs = structuredClone(store.dataTabs());
              const device = tabs?.tabs
                .flatMap((tab: Tab) => tab.cards)
                .flatMap((card: Card) => card.items)
                .find((item: Item) => item.id === data.id);

              if (device) {
                device.state = !data.state;
              }

              patchState(store, { error: errorMessage, dataTabs: tabs });
              return of(null);
            }),
          ),
        ),
      ),
    ),
    initializeDashboards: rxMethod(
      pipe(
        tap(() => {
          patchState(store, { loading: true });
        }),
        switchMap(() =>
          apiService.getDashboards().pipe(
            switchMap((dashboards) => {
              const zero = 0;
              const currentDashboardTitle = dashboards[zero]?.title || null;
              const currentDashboardId = dashboards[zero]?.id || null;

              patchState(store, {
                dashboards,
                currentDashboardTitle,
                currentDashboardId,
              });

              if (currentDashboardId !== null) {
                return apiService.getTabById(currentDashboardId).pipe(
                  tap((data) => {
                    const firstTab = data.tabs[zero];
                    patchState(store, {
                      dataTabs: data,
                      currentTabTitle: firstTab.title,
                      currentTab: firstTab.id,
                      loading: false,
                    });
                  }),
                  catchError((error: unknown) => {
                    const errorMessage =
                      error instanceof Error ? error.message : 'Unknown error';
                    patchState(store, { error: errorMessage, loading: false });
                    return of(null);
                  }),
                );
              }

              patchState(store, { loading: false });
              return of(null);
            }),
            catchError((error: unknown) => {
              const errorMessage =
                error instanceof Error ? error.message : 'Unknown error';
              patchState(store, { error: errorMessage, loading: false });
              return of(null);
            }),
          ),
        ),
      ),
    ),
  })),
);
