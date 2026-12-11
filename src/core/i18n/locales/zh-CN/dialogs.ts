import type { DialogsKey } from '@/core/i18n/locales/en/dialogs';
import type { TranslationValue } from '@/core/i18n/types';

const zhDialogs: Record<DialogsKey, TranslationValue> = {
  'dialogs.browseFolder.title': '选择受管文件夹',
  'dialogs.deleteFiles.confirm': '请确认你要删除以下文件。此操作具有破坏性，且无法撤销。',
  'dialogs.deleteFiles.confirmButton': '删除文件',
  'dialogs.deleteFiles.filesLabel': '个文件',
  'dialogs.deleteFiles.missingPath': '<文件 {{id}} 缺少路径>',
  'dialogs.deleteFiles.removeHint': '如果误添加了文件，请点击文件名右侧的图标将其移除。',
  'dialogs.deleteFiles.title': '删除确认',
  'dialogs.hashTypes.enabledAlgorithms': '已启用的算法',
  'dialogs.hashTypes.title': '{{name}} - 哈希类型',
  'dialogs.metadataExport.automaticHint': '自动链接是由 Shoko 创建、尚未经用户验证的链接。',
  'dialogs.metadataExport.automaticLinks': '自动链接',
  'dialogs.metadataExport.automaticOnly': '仅自动',
  'dialogs.metadataExport.descriptionPrefix': '将你的 AniDB 到 ',
  'dialogs.metadataExport.descriptionSuffix':
    ' 的链接下载为 CSV 文件。该文件之后可以再次导入，也可以导入到另一台 Shoko Server。',
  'dialogs.metadataExport.episodeMapping': '剧集映射',
  'dialogs.metadataExport.episodeMappingHint': '按链接是否映射到剧集来筛选系列和剧集链接。电影链接不受影响。',
  'dialogs.metadataExport.filtersHint': '仅导出匹配所有给定 ID 的链接。每个 ID 只筛选包含它的分类。',
  'dialogs.metadataExport.includeAll': '包含全部',
  'dialogs.metadataExport.includeComments': '包含注释',
  'dialogs.metadataExport.includeCommentsHint': '在每个链接上方添加标题，使文件更易读。导入时会忽略注释。',
  'dialogs.metadataExport.mappedOnly': '仅已映射',
  'dialogs.metadataExport.sections': '分类',
  'dialogs.metadataExport.sectionsRequired': '请至少选择一个要导出的分类。',
  'dialogs.metadataExport.title': '导出 {{source}} 交叉引用',
  'dialogs.metadataExport.unmappedOnly': '仅未映射',
  'dialogs.metadataExport.verifiedOnly': '仅用户已验证',
  'dialogs.metadataImport.browse': '浏览',
  'dialogs.metadataImport.changeFile': '更换文件',
  'dialogs.metadataImport.descriptionPrefix': '从 Shoko 导出的 CSV 文件中添加 AniDB 到 ',
  'dialogs.metadataImport.descriptionSuffix': ' 的链接。你已验证的链接绝不会被降级为自动链接。',
  'dialogs.metadataImport.dropHint': '将 CSV 文件拖放到此处',
  'dialogs.metadataImport.onlyCsv': '仅支持 CSV 文件。',
  'dialogs.metadataImport.removeExisting.description': '移除文件中每个 AniDB 剧集现有但不属于该文件的电影和剧集链接。',
  'dialogs.metadataImport.removeExisting.label': '移除现有链接',
  'dialogs.releaseManagement.title': '发布管理设置',
  'dialogs.textSources.title': '{{type}}来源',
};

export default zhDialogs;
