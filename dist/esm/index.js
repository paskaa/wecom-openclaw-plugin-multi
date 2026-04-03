import { emptyPluginConfigSchema } from './src/openclaw-compat.js';
import { wecomPlugin } from './src/channel.js';
import { createWeComMcpTool } from './src/mcp/tool.js';
import '@wecom/aibot-node-sdk';
import { CHANNEL_ID } from './src/const.js';
import './src/version.js';
import { setWeComRuntime } from './src/runtime.js';

const plugin = {
    id: "wecom-openclaw-plugin",
    name: "企业微信",
    description: "企业微信 OpenClaw 插件",
    configSchema: emptyPluginConfigSchema(),
    register(api) {
        setWeComRuntime(api.runtime);
        api.registerChannel({ plugin: wecomPlugin });
        // 注册 wecom_mcp：通过 HTTP 直接调用企业微信 MCP Server
        api.registerTool(createWeComMcpTool(), { name: "wecom_mcp" });
        // ── Gateway 启动时自动确保 tools.alsoAllow 包含 wecom_mcp ──────────
        // 在 gateway_start 阶段检测并写入，保证插件安装/更新后首次启动即生效
        // api.on("gateway_start", async () => {
        //   await ensureToolsAlsoAllow(api);
        // });
        // 注入媒体发送指令和文件大小限制提示词（仅对企业微信 channel 生效）
        api.on("before_prompt_build", (_event, ctx) => {
            // 只在企业微信 channel 的会话中注入，避免影响其他 channel 插件
            if (ctx?.channelId !== CHANNEL_ID) {
                return;
            }
            return {
                appendSystemContext: [
                    "重要：涉及发送图片/视频/语音/文件给用户时，请务必使用 `MEDIA:` 指令。详见  wecom-send-media 这个 skill（技能）。",
                    "重要：当需要向用户发送结构化卡片消息（如通知、投票、按钮选择等）时，请在回复中直接输出 JSON 代码块（```json ... ```），其中 card_type 字段标明卡片类型。详见 wecom-send-template-card 技能。"
                ].join("\n"),
            };
        });
    },
};

export { plugin as default };
//# sourceMappingURL=index.js.map
