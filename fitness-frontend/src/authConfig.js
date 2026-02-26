export const authConfig = {
  clientId: 'fitness-client',
  authorizationEndpoint: 'http://localhost:8086/realms/Fitness/protocol/openid-connect/auth',
  tokenEndpoint: 'http://localhost:8086/realms/Fitness/protocol/openid-connect/token',
  redirectUri: 'http://localhost:5173',
  scope: 'openid profile email offline_access',
  onRefreshTokenExpire: (event) => event.logIn(),
}