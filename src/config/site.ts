/**
 * 站点级配置：评论、音乐、社交链接等
 * 部署后按需填写，留空的功能会自动隐藏。
 */
export const siteConfig = {
  /** 站点标题 */
  name: 'void@blog',
  /** 一句话签名 */
  slogan: 'Stay hungry. Stay foolish.',
  /** 站长 */
  author: 'Dev',

  /**
   * giscus 评论配置（https://giscus.app/zh-CN）
   * 步骤：打开 giscus.app → 填入你的仓库 → 复制下面 4 个值粘到这里即可启用。
   * 全部留空时文章页不显示评论区。
   */
  giscus: {
    repo: '', // 例如 'username/my-blog'
    repoId: '',
    category: '',
    categoryAnnouncements: '',
    mapping: 'pathname',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'bottom',
    theme: 'light',
    lang: 'zh-CN',
  },

  /** 背景音乐：把音频放到 public/audio/ 后填写文件名；文件不存在时播放按钮自动隐藏 */
  music: {
    tracks: [] as { title: string; src: string }[],
  },

  /** 社交链接（显示在首页与页脚） */
  social: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'RSS', href: '/feed.xml' },
  ],
};
