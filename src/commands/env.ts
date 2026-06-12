import type { Command } from '../commands.js';
import { t } from '../utils/i18n.js';

export const envCommand: Command = {
  name: 'env',
  description: 'Show relevant environment variables',
  isEnabled: () => true,
  call: async (args, context) => {
    const vars = [
      `NARA_API_KEY: ${process.env.NARA_API_KEY ? '****' + process.env.NARA_API_KEY.slice(-4) : '(not set)'}`,
      `NARA_BASE_URL: ${process.env.NARA_BASE_URL ?? '(not set)'}`,
      `NARA_MODEL: ${process.env.NARA_MODEL ?? '(not set)'}`,
      `NODE_ENV: ${process.env.NODE_ENV ?? '(not set)'}`,
    ];
    return t(context.language, 'cmd_env_title') + '\n  ' + vars.join('\n  ');
  },
};
