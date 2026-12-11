import type { LoginKey } from '@/core/i18n/locales/en/login';
import type { TranslationValue } from '@/core/i18n/types';

const zhLogin: Record<LoginKey, TranslationValue> = {
  'login.art.seriesNotFound': '未找到系列',
  'login.firstTime.continuePrefix': '请点击下方的',
  'login.firstTime.continueSuffix': '按钮以开始。',
  'login.firstTime.setupHighlight': '首次设置',
  'login.firstTime.setupPrefix': '在 Shoko 开始整理你的动漫收藏之前，你需要先完成',
  'login.firstTime.setupSuffix': '流程。此步骤可让你根据自己的偏好调整 Shoko，设计上简洁快捷，只需几分钟即可完成。',
  'login.firstTime.welcome': '欢迎使用 Shoko，感谢你的安装！',
  'login.password': '密码',
  'login.rememberMe': '记住我',
  'login.submit': '登录',
  'login.title': '登录 | Shoko',
  'login.toast.invalidCredentials': '用户名或密码无效，请重试。',
  'login.username': '用户名',
};

export default zhLogin;
