import type { FirstRunKey } from '@/core/i18n/locales/en/firstRun';
import type { TranslationValue } from '@/core/i18n/types';

const zhFirstRun: Record<FirstRunKey, TranslationValue> = {
  'firstRun.acknowledgement.disclaimer':
    '需要说明的是，Shoko 是一款动漫编目程序，而非独立的流媒体服务。因此，它需要访问本地实体文件才能播放。此外，Shoko 不提供任何获取或下载动漫剧集的服务。',
  'firstRun.acknowledgement.joinPrefix':
    '我们一直在寻找有才华的人加入我们的团队！如果你认为自己具备贡献所需的技能和专业知识，欢迎来',
  'firstRun.acknowledgement.joinSuffix': ' 与我们交流。',
  'firstRun.acknowledgement.license':
    '本软件按“原样”提供，不附带任何明示或暗示的保证，包括但不限于对适销性、特定用途适用性和非侵权性的保证。在任何情况下，作者或版权持有人均不对任何索赔、损害或其他责任负责，无论该责任源于合同、侵权行为或其他行为，亦无论是否与软件或软件的使用或其他交易有关。',
  'firstRun.anidbAccount.accountMiddle': '创建账号。请注意，由于 AniDB API 的限制，你的密码只能包含',
  'firstRun.anidbAccount.accountPrefix': '使用 Shoko 需要 AniDB 账号。如果你还没有账号，',
  'firstRun.anidbAccount.accountSuffix': '字符。使用其他字符会导致你在尝试登录时被封禁。',
  'firstRun.anidbAccount.alphanumeric': '字母和数字',
  'firstRun.anidbAccount.clickHere': '点击此处',
  'firstRun.anidbAccount.description':
    'Shoko 利用 AniDB，将文件哈希与其庞大的数据库进行比对，从而快速识别系列并将其添加到你的收藏。此外，AniDB 还提供系列和剧集的补充信息，提升你的使用体验。',
  'firstRun.anidbAccount.testFailed': '登录失败！',
  'firstRun.anidbAccount.testSuccess': 'AniDB 测试成功！',
  'firstRun.anidbAccount.title': '添加你的 AniDB 账号',
  'firstRun.dataCollection.assurance':
    '我们向用户保证，我们重视数据隐私，仅收集无法识别个人身份的信息来改进 Shoko，这意味着我们不会收集任何可用于识别你身份的个人信息。我们对你的收藏中有哪些具体作品、你观看了什么内容并不感兴趣。我们唯一的目标是改进 Shoko，收集的数据将帮助我们实现这一目标。',
  'firstRun.dataCollection.introPrefix':
    'Shoko 是一个由志愿者在业余时间开发的开源项目。为了更有效地改进 Shoko，我们集成了',
  'firstRun.dataCollection.introSuffix': '，这是一个帮助跟踪错误和监控性能的第三方服务。',
  'firstRun.dataCollection.privacy':
    '我们理解数据隐私是许多人关注的重要问题。因此，我们希望透明地说明我们收集的数据，以消除你的顾虑。我们收集的信息与 Shoko 的使用方式有关，例如错误消息和性能指标。这些数据使我们能够快速定位并解决问题，并优先安排改进工作，让软件更加稳定、易用。',
  'firstRun.documentation': '文档',
  'firstRun.finish': '完成',
  'firstRun.getHelpOnDiscord': '在 Discord 上获取帮助',
  'firstRun.localAccount.createSuccess': '账号创建成功！',
  'firstRun.localAccount.description':
    '要使用 Shoko，你需要创建一个账号。该账号将允许 Shoko 管理指向所有受支持的元数据站点的链接，从而实现观看状态和收藏状态的同步。',
  'firstRun.localAccount.title': '创建你的账号',
  'firstRun.managedFolders.add': '添加受管文件夹',
  'firstRun.managedFolders.current': '当前受管文件夹',
  'firstRun.managedFolders.deleteSuccess': '受管文件夹已删除！',
  'firstRun.managedFolders.description':
    '为了让 Shoko 正常运行，至少需要一个受管文件夹。不过，你可以按需添加任意数量的导入文件夹。请注意，你只能选择一个文件夹作为指定的拖放目标。',
  'firstRun.managedFolders.empty': '尚未添加受管文件夹',
  'firstRun.managedFolders.flagDestination': '目标',
  'firstRun.managedFolders.flagSource': '来源',
  'firstRun.managedFolders.flagWatch': '监视',
  'firstRun.metadataSources.description':
    'Shoko 从 AniDB 以及插件添加的来源获取收藏中系列的元数据。我们强烈建议你查看每个来源的设置，并按自己的偏好进行配置。',
  'firstRun.metadataSources.recentlyImported': '最近导入',
  'firstRun.metadataSources.tab.description':
    '除了 AniDB 之外，Shoko 获取信息和图片来源的地方。此处的所有内容都会在点击“下一个”时保存，但每个提供方自己的设置需通过其各自的按钮保存。',
  'firstRun.metadataSources.tab.searchOptions': '搜索选项',
  'firstRun.metadataSources.tabMetadata': '元数据',
  'firstRun.pageTitle': '首次运行 > {{step}} | Shoko',
  'firstRun.password': '密码',
  'firstRun.plugins.description':
    '插件为 Shoko 添加元数据来源、发行版提供方和其他功能。此步骤是可选的：你可以现在安装插件（在首次启动服务器之前），也可以稍后在设置中安装。',
  'firstRun.plugins.restartNotice':
    '在此处安装、更新、启用或禁用的插件只有在服务器重启后才会生效。你目前的设置会保留。',
  'firstRun.startServer.description':
    '在此页面你可以尝试启动服务器，启动进度会显示在下方。启动和数据库创建过程完成后，你便可以设置受管文件夹。',
  'firstRun.startServer.notStarted': '未启动！',
  'firstRun.startServer.started': '已启动！',
  'firstRun.startServer.failedTitle': '服务器启动失败。',
  'firstRun.startServer.failedDescription':
    '如果是插件导致，可在“管理插件”中禁用、更新或卸载它。状态页会显示完整信息，问题修复后可在那里重启服务器。',
  'firstRun.startServer.serverStatus': '服务器状态',
  'firstRun.startServer.managePlugins': '管理插件',
  'firstRun.step.acknowledgement': '确认声明',
  'firstRun.step.anidbAccount': 'AniDB 账号',
  'firstRun.step.dataCollection': '数据收集',
  'firstRun.step.localAccount': '本地账号',
  'firstRun.step.managedFolders': '受管文件夹',
  'firstRun.step.metadataSources': '元数据来源',
  'firstRun.step.plugins': '插件',
  'firstRun.step.startServer': '启动服务器',
  'firstRun.username': '用户名',
};

export default zhFirstRun;
