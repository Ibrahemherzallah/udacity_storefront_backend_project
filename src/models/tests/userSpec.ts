import { User, UserStore } from '../user.model';
import bcrypt from 'bcrypt';

const store = new UserStore();

describe('User Model', () => {
  const testUser: User = {
    first_name: 'John',
    last_name: 'Doe',
    password: 'secret123',
  };

  let createdUser: User;

  it('should have index method', () => {
    expect(store.index).toBeDefined();
  });

  it('should have show method', () => {
    expect(store.show).toBeDefined();
  });

  it('should have create method', () => {
    expect(store.create).toBeDefined();
  });

  it('create method should add a user and hash password', async () => {
    createdUser = await store.create(testUser);

    expect(createdUser.first_name).toEqual('John');
    expect(createdUser.last_name).toEqual('Doe');
    expect(createdUser.id).toBeDefined();

    expect(createdUser.password).not.toEqual(testUser.password);

    const pepper = process.env.BCRYPT_PASSWORD as string;
    const isValid = bcrypt.compareSync(
      testUser.password + pepper,
      createdUser.password
    );
    expect(isValid).toBeTrue();
  });

  it('index method should return a list containing the created user', async () => {
    const result = await store.index();
    expect(result.length).toBeGreaterThan(0);

    const user = result.find(u => u.id === createdUser.id);
    expect(user?.first_name).toEqual('John');
    expect(user?.last_name).toEqual('Doe');
  });

  it('show method should return the correct user', async () => {
    const user = await store.show(createdUser.id as string);
    expect(user.first_name).toEqual('John');
    expect(user.last_name).toEqual('Doe');
  });
});
