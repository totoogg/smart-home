export type Data = {
  tabs: Tab[];
};

export type Tab = {
  id: string;
  title: string;
  cards: Card[];
};

export type Card = {
  id: string;
  title: string;
  layout: string;
  items: Item[];
};

export type Item = {
  type: string;
  icon: string;
  label: string;
  value?: Value;
  state?: boolean;
};

export type Value = {
  amount: number;
  unit: string;
};

export type ToggleDevice = { label: string; state: boolean | undefined };

export type ToggleCardDevice = { id: string; devices: ToggleDevice };

export type ToggleGroupDevice = { id: string; toggle: boolean };

export type ProfileData = {
  fullName: string;
  initials: string;
};

export type Dashboards = {
  id: string;
  title: string;
  icon: string;
};

export type TabParameters = {
  id: string;
  title: string;
};
