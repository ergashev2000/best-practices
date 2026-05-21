export type ApiUserRole = 'admin' | 'moderator' | 'user';

export type ApiUser = {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  gender: 'male' | 'female';
  email: string;
  phone: string;
  username: string;
  image: string;
  role: ApiUserRole;
  company: {
    department: string;
    name: string;
    title: string;
  };
  address: {
    city: string;
    country: string;
  };
};

export type UsersListResponse = {
  users: ApiUser[];
  total: number;
  skip: number;
  limit: number;
};
