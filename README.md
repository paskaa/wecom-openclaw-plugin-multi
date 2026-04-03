# WeCom OpenClaw Plugin - Multi-Account Support

基于官方 `@wecom/wecom-openclaw-plugin` 修改，支持多机器人（多账号）配置。

## 新增功能

- **多账号模式 (matrix)**: 支持配置多个企微机器人，每个机器人绑定不同智能体
- **自动模式检测**: 根据配置自动识别单账号/多账号模式
- **向后兼容**: 保持原有单账号配置方式完全兼容

## 配置示例

### 多账号模式

```json
{
  "channels": {
    "wecom": {
      "enabled": true,
      "defaultAccount": "architect",
      "accounts": {
        "architect": {
          "name": "HIS架构师机器人",
          "botId": "bot_id_1",
          "secret": "secret_1"
        },
        "backend": {
          "name": "HIS后端机器人",
          "botId": "bot_id_2",
          "secret": "secret_2"
        }
      }
    }
  },
  "bindings": [
    { "agentId": "his-architect", "match": { "channel": "wecom", "accountId": "architect" } },
    { "agentId": "his-backend", "match": { "channel": "wecom", "accountId": "backend" } }
  ]
}
```

### 单账号模式 (legacy)

```json
{
  "channels": {
    "wecom": {
      "enabled": true,
      "botId": "your_bot_id",
      "secret": "your_secret"
    }
  }
}
```

## 使用方式

1. 在企微管理后台创建多个机器人
2. 配置 `accounts` 对象，每个账号对应一个机器人
3. 配置 `bindings` 将机器人绑定到智能体
4. 重启 Gateway: `openclaw gateway restart`

## License

MIT
