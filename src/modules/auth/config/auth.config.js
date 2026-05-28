module.exports = {
  accessTokenExpiry: '15m',
  refreshTokenExpiryDays: 7,

  password: {
    saltRounds: 12,
    minLength: 8,
  },

  session: {
    maxDevices: 5,
  },
};