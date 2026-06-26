module.exports = {
  urls: {
    gcashApp: 'https://app.gcash.com',
    login: 'https://app.gcash.com/login',
    dashboard: 'https://app.gcash.com/dashboard',
    profile: 'https://app.gcash.com/profile',
    sendMoney: 'https://app.gcash.com/send-money',
    qrGeneration: 'https://app.gcash.com/profile/generate-qr'
  },
  urlPatterns: {
    dashboard: /\/dashboard$/,
    profile: /\/profile$/,
    sendMoney: /\/send-money$/,
    qrGeneration: /\/profile\/generate-qr$/
  },
  users: {
    recipient: {
      mobile: '+639171234567',
      password: 'Test@123'
    },
    sender: {
      mobile: '+639187654321',
      password: 'Sender@123'
    },
    basicAccount: {
      mobile: '+639187654321',
      password: 'Sender@123',
      accountType: 'Basic',
      remainingLimit: 2000
    },
    fullyVerifiedAccount: {
      mobile: '+639187654321',
      password: 'Sender@123',
      accountType: 'Fully Verified',
      remainingLimit: 50000
    },
    validUser: {
      email: 'user@example.com',
      password: 'ValidPass123'
    },
    invalidUser: {
      email: 'invalid@example.com',
      password: 'ValidPass123'
    }
  },
  amounts: {
    preset500: '₱500',
    preset5000: '₱5,000',
    preset75000: '₱75,000',
    maxBasic: '₱2,000',
    maxFullyVerified: '₱50,000',
    suggested: ['₱500', '₱1,000', '₱1,500', '₱2,000']
  },
  errors: {
    qrExpired: 'QR expired',
    qrExpiredAlt: 'This QR code has expired',
    unableToReadQR: 'Unable to read QR code',
    qrScanFailed: 'QR code scan failed',
    invalidCredentials: 'Invalid email or password',
    emailRequired: 'Email is required',
    passwordRequired: 'Password is required',
    invalidEmailFormat: 'Please enter a valid email address'
  },
  messages: {
    requestNewQR: 'Request New QR Code',
    enterManually: 'Enter Mobile Number Manually',
    transactionSuccess: 'Transaction successful'
  },
  pageTitles: {
    login: /Login/i,
    dashboard: /Dashboard/i,
    profile: /Profile/i,
    sendMoney: /Send Money/i
  },
  qrCodes: {
    validQRAge: 2,
    expiredQRAge: 25,
    damagePercentage: 30
  }
};