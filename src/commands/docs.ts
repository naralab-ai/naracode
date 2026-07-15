import type { Command } from '../commands.js';

export const docsCommand: Command = {
  name: 'docs',
  aliases: ['documentation', 'doc'],
  description: 'Show documentation URL',
  isEnabled: () => true,
  call: async (_args, context) => {
    const lang = context.language;
    return lang === 'th' ? '📖 เปิดเอกสารนรา Code:\n  https://naralab-ai.github.io/naracode/coder/start/' :
           lang === 'zh-CN' ? '📖 打开文档：\n  https://naralab-ai.github.io/naracode/coder/start/' :
           lang === 'ja' ? '📖 ドキュメントを開く：\n  https://naralab-ai.github.io/naracode/coder/start/' :
           '📖 Open Nara Code docs:\n  https://naralab-ai.github.io/naracode/coder/start/';
  },
};
