/* eslint-disable max-lines-per-function */
import { Card, Dashboards, Data, Tab } from '../types/types';
import { catchError, of, pipe, switchMap, tap } from 'rxjs';
import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { DataApi } from '../services/data-api';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

type DashboardState = {
  dashboards: Dashboards[];
  dataTabs: Data | null;
  currentDashboardTitle: string | null;
  currentDashboardId: string | null;
  editMode: boolean;
  loading: boolean;
  error: string | null;
  editDevices: Card[];
  currentTab: string | null;
  currentTabTitle: string | null;
  idEditCard: string | null;
  isInitial: boolean;
  createDashboardId: string | null;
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
  withMethods((store, apiService = inject(DataApi)) => ({
    updateCreateDashboardId(id: string): void {
      patchState(store, { createDashboardId: id });
    },
    openEditCard(idEditCard: string): void {
      patchState(store, { idEditCard });
    },
    updateIsInitial(): void {
      patchState(store, { isInitial: false });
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
