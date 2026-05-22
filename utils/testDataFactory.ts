import { faker } from '@faker-js/faker';

export function uniqueEmail(prefix = 'test'): string {
  return `${prefix}_${Date.now()}@example.com`;
}

export function randomUser() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  return {
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`,
    email: uniqueEmail('user'),
    password: 'P@ssw0rd!1',
    company: 'QA Lab',
    address1: faker.location.streetAddress(),
    address2: 'Suite 1',
    country: 'United States',
    state: faker.location.state({ abbreviated: true }),
    city: faker.location.city(),
    zipcode: faker.location.zipCode(),
    mobileNumber: faker.string.numeric(10),
    day: '10',
    month: 'May',
    year: '1990',
  } as const;
}
