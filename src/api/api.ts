import { Phone, Accessory, Tablet, CategoryMap } from '../types';

async function getPhonesFromServer() {
  const response = await fetch(`/api/phones.json`);

  const data: Phone[] = await response.json();

  return data;
}

async function getAccessoryFromServer() {
  const response = await fetch(`/api/accessories.json`);

  const data: Accessory[] = await response.json();

  return data;
}

async function getTabletFromServer() {
  const response = await fetch(`/api/tablets.json`);

  const data: Tablet[] = await response.json();

  return data;
}

export async function getListFromCategories<T extends keyof CategoryMap>(
  category: T,
): Promise<CategoryMap[T]> {
  if (category === 'phone') {
    return getPhonesFromServer() as unknown as Promise<CategoryMap[T]>;
  } else if (category === 'accessory') {
    return getAccessoryFromServer() as unknown as Promise<CategoryMap[T]>;
  } else {
    return getTabletFromServer() as unknown as Promise<CategoryMap[T]>;
  }
}
