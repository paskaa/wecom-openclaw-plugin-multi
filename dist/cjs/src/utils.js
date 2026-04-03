import { DEFAULT_ACCOUNT_ID } from './openclaw-compat.js';
import { CHANNEL_ID } from './const.js';

/**
 * 企业微信公共工具函数
 */
const DefaultWsUrl = "wss://openws.work.weixin.qq.com";

/**
 * 检测配置模式
 * - legacy: 单账号模式（顶层有 botId/bot 字段）
 * - matrix: 多账号模式（有 accounts 对象）
 */
function detectConfigMode(wecomConfig) {
    // 如果有 accounts 对象，使用多账号模式
    if (wecomConfig.accounts && typeof wecomConfig.accounts === 'object') {
        return 'matrix';
    }
    // 否则使用单账号模式
    return 'legacy';
}

/**
 * 获取默认账号ID
 */
function getDefaultAccountId(wecomConfig) {
    // 显式配置的默认账号
    if (wecomConfig.defaultAccount) {
        return wecomConfig.defaultAccount;
    }
    // 矩阵模式下，取 accounts 的第一个 key
    if (wecomConfig.accounts && typeof wecomConfig.accounts === 'object') {
        const accountIds = Object.keys(wecomConfig.accounts);
        if (accountIds.length > 0) {
            return accountIds[0];
        }
    }
    // 回退到默认值
    return DEFAULT_ACCOUNT_ID;
}

/**
 * 解析企业微信账户配置（支持多账号）
 * @param cfg - OpenClaw 配置
 * @param accountId - 可选，指定账号ID。不传则返回默认账号
 */
function resolveWeComAccount(cfg, accountId) {
    const wecomConfig = (cfg.channels?.[CHANNEL_ID] ?? {});
    const mode = detectConfigMode(wecomConfig);

    if (mode === 'matrix') {
        // 多账号模式
        const resolvedAccountId = accountId ?? getDefaultAccountId(wecomConfig);
        const accountConfig = wecomConfig.accounts?.[resolvedAccountId] ?? {};

        return {
            accountId: resolvedAccountId,
            name: accountConfig.name ?? wecomConfig.name ?? `企业微信(${resolvedAccountId})`,
            enabled: accountConfig.enabled ?? wecomConfig.enabled ?? false,
            websocketUrl: accountConfig.websocketUrl || wecomConfig.websocketUrl || DefaultWsUrl,
            botId: accountConfig.botId ?? "",
            secret: accountConfig.secret ?? "",
            sendThinkingMessage: accountConfig.sendThinkingMessage ?? wecomConfig.sendThinkingMessage ?? true,
            config: { ...wecomConfig, ...accountConfig },
        };
    } else {
        // 单账号模式（legacy）
        return {
            accountId: DEFAULT_ACCOUNT_ID,
            name: wecomConfig.name ?? "企业微信",
            enabled: wecomConfig.enabled ?? false,
            websocketUrl: wecomConfig.websocketUrl || DefaultWsUrl,
            botId: wecomConfig.botId ?? "",
            secret: wecomConfig.secret ?? "",
            sendThinkingMessage: wecomConfig.sendThinkingMessage ?? true,
            config: wecomConfig,
        };
    }
}

/**
 * 解析所有企业微信账户配置
 * @param cfg - OpenClaw 配置
 * @returns 账户配置数组
 */
function resolveWeComAccounts(cfg) {
    const wecomConfig = (cfg.channels?.[CHANNEL_ID] ?? {});
    const mode = detectConfigMode(wecomConfig);

    if (mode === 'matrix') {
        // 多账号模式：返回所有账号
        const accountIds = Object.keys(wecomConfig.accounts ?? {});
        return accountIds.map(id => resolveWeComAccount(cfg, id));
    } else {
        // 单账号模式：返回单一账号
        return [resolveWeComAccount(cfg)];
    }
}

/**
 * 获取所有账号ID列表
 */
function listAccountIds(cfg) {
    const wecomConfig = (cfg.channels?.[CHANNEL_ID] ?? {});
    const mode = detectConfigMode(wecomConfig);

    if (mode === 'matrix') {
        return Object.keys(wecomConfig.accounts ?? {});
    }
    return [DEFAULT_ACCOUNT_ID];
}
/**
 * 设置企业微信账户配置（支持多账号）
 * @param cfg - OpenClaw 配置
 * @param account - 账户配置
 * @param accountId - 可选，账号ID。不传则使用默认账号
 */
function setWeComAccount(cfg, account, accountId) {
    const wecomConfig = (cfg.channels?.[CHANNEL_ID] ?? {});
    const mode = detectConfigMode(wecomConfig);

    if (mode === 'matrix' && accountId) {
        // 多账号模式：更新指定账号
        const existingAccount = wecomConfig.accounts?.[accountId] ?? {};
        const mergedAccount = {
            enabled: account.enabled ?? existingAccount?.enabled ?? true,
            botId: account.botId ?? existingAccount?.botId ?? "",
            secret: account.secret ?? existingAccount?.secret ?? "",
            allowFrom: account.allowFrom ?? existingAccount?.allowFrom,
            dmPolicy: account.dmPolicy ?? existingAccount?.dmPolicy,
            ...(account.websocketUrl || existingAccount?.websocketUrl
                ? { websocketUrl: account.websocketUrl ?? existingAccount?.websocketUrl }
                : {}),
            ...(account.name || existingAccount?.name
                ? { name: account.name ?? existingAccount?.name }
                : {}),
            ...(account.sendThinkingMessage !== undefined || existingAccount?.sendThinkingMessage !== undefined
                ? { sendThinkingMessage: account.sendThinkingMessage ?? existingAccount?.sendThinkingMessage }
                : {}),
        };
        return {
            ...cfg,
            channels: {
                ...cfg.channels,
                [CHANNEL_ID]: {
                    ...wecomConfig,
                    accounts: {
                        ...(wecomConfig.accounts ?? {}),
                        [accountId]: mergedAccount,
                    },
                },
            },
        };
    } else {
        // 单账号模式（legacy）
        const existing = wecomConfig;
        const merged = {
            enabled: account.enabled ?? existing?.enabled ?? true,
            botId: account.botId ?? existing?.botId ?? "",
            secret: account.secret ?? existing?.secret ?? "",
            allowFrom: account.allowFrom ?? existing?.allowFrom,
            dmPolicy: account.dmPolicy ?? existing?.dmPolicy,
            ...(account.websocketUrl || existing?.websocketUrl
                ? { websocketUrl: account.websocketUrl ?? existing?.websocketUrl }
                : {}),
            ...(account.name || existing?.name
                ? { name: account.name ?? existing?.name }
                : {}),
            ...(account.sendThinkingMessage !== undefined || existing?.sendThinkingMessage !== undefined
                ? { sendThinkingMessage: account.sendThinkingMessage ?? existing?.sendThinkingMessage }
                : {}),
        };
        return {
            ...cfg,
            channels: {
                ...cfg.channels,
                [CHANNEL_ID]: merged,
            },
        };
    }
}

export { DefaultWsUrl, detectConfigMode, resolveWeComAccount, resolveWeComAccounts, setWeComAccount, listAccountIds, getDefaultAccountId };
//# sourceMappingURL=utils.js.map
