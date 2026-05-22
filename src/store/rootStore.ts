import { types, flow, getRoot } from 'mobx-state-tree';
import type { Instance } from 'mobx-state-tree';

interface IRootStore {
  loadPage: (offset: number) => Promise<void>;
}
import {
  fetchMeters as apiFetchMeters,
  fetchAreas as apiFetchAreas,
  deleteMeter as apiDeleteMeter,
} from '../api/apiClient';

const HouseModel = types.model('House', {
  id: types.string,
  address: types.string,
});

const AreaModel = types.model('Area', {
  id: types.identifier,
  str_number_full: types.string,
  house: HouseModel,
});

const MeterModel = types.model('Meter', {
  id: types.identifier,
  _type: types.array(types.string),
  area: types.model({ id: types.string }),
  is_automatic: types.maybeNull(types.boolean),
  description: types.maybeNull(types.string),
  installation_date: types.maybeNull(types.string),
  initial_values: types.array(types.number),
  serial_number: types.string,
  brand_name: types.maybeNull(types.string),
  model_name: types.maybeNull(types.string),
  communication: types.string,
});

const AreasStore = types
  .model('AreasStore', {
    areas: types.map(AreaModel),
  })
  .actions((self) => ({
    fetchAreas: flow(function* (ids: string[]) {
      const unknownIds = [...new Set(ids)].filter((id) => !self.areas.has(id));
      if (!unknownIds.length) return;
      const data: Awaited<ReturnType<typeof apiFetchAreas>> =
        yield apiFetchAreas(unknownIds);
      data.results.forEach((area) => self.areas.set(area.id, area));
    }),
  }));

const MetersStore = types
  .model('MetersStore', {
    meters: types.array(MeterModel),
    total: types.number,
    offset: types.number,
    isLoading: types.boolean,
    isDeleting: types.maybeNull(types.string),
  })
  .views((self) => ({
    get currentPage() {
      return Math.floor(self.offset / 20) + 1;
    },
    get totalPages() {
      return Math.ceil(self.total / 20);
    },
  }))
  .actions((self) => ({
    fetchMeters: flow(function* (offset: number) {
      self.isLoading = true;
      try {
        const data: Awaited<ReturnType<typeof apiFetchMeters>> =
          yield apiFetchMeters(offset);
        self.meters.replace(data.results as unknown as Instance<typeof MeterModel>[]);
        self.total = data.count;
        self.offset = offset;
      } finally {
        self.isLoading = false;
      }
    }),
    deleteMeter: flow(function* (id: string) {
      self.isDeleting = id;
      try {
        yield apiDeleteMeter(id);
        const root = getRoot(self) as any;
        yield root.loadPage(self.offset);
      } finally {
        self.isDeleting = null;
      }
    }),
  }));

export const RootStore = types.model('RootStore', {
  metersStore: MetersStore,
  areasStore: AreasStore,
})
  .actions((self) => ({
    loadPage: flow(function* (offset: number) {
      yield self.metersStore.fetchMeters(offset);
      const ids = self.metersStore.meters.map((m) => m.area.id);
      yield self.areasStore.fetchAreas(ids);
    })
  }))

export const rootStore = RootStore.create({
  metersStore: {
    meters: [],
    total: 0,
    offset: 0,
    isLoading: false,
    isDeleting: null,
  },
  areasStore: {
    areas: {},
  },
});

export type RootStoreType = typeof rootStore;
