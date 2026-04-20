export const demoCredentials = {
  email: 'john.doe@mail.com',
  password: '12345678',
};

export function isDemoAccountValid(email, password) {
  return email === demoCredentials.email && password === demoCredentials.password;
}