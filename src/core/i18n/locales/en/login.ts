const enLogin = {
  'login.art.seriesNotFound': 'Series Not Found',
  'login.firstTime.continuePrefix': 'Click',
  'login.firstTime.continueSuffix': 'below to proceed.',
  'login.firstTime.setupHighlight': 'First Time Setup',
  'login.firstTime.setupPrefix':
    'Before Shoko can begin organizing your anime collection, you\'ll need to go through the',
  'login.firstTime.setupSuffix':
    'process. This step lets you tailor Shoko according to your preferences, and is designed to be quick and straightforward, requiring only a few minutes of your time.',
  'login.firstTime.welcome': 'Welcome, and thank you for installing Shoko!',
  'login.password': 'Password',
  'login.rememberMe': 'Remember Me',
  'login.submit': 'Login',
  'login.title': 'Login | Shoko',
  'login.toast.invalidCredentials': 'Invalid Username or Password. Try again.',
  'login.username': 'Username',
} as const;

export type LoginKey = keyof typeof enLogin;

export default enLogin;
