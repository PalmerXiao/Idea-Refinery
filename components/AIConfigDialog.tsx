'use client';

import { useState, useEffect } from 'react';
import { useAIConfigStore, providerPresets, AIProvider } from '@/lib/ai-config-store';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Settings, Check, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { AIModelSelect } from '@/components/AIModelSelect';

export function AIConfigDialog() {
  const { config, updateConfig } = useAIConfigStore();
  const [open, setOpen] = useState(false);
  const [localConfig, setLocalConfig] = useState(config);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');

  useEffect(() => {
    setLocalConfig(config);
  }, [config]);

  const handleProviderChange = (provider: AIProvider) => {
    const preset = providerPresets[provider];
    setLocalConfig({
      ...localConfig,
      provider,
      baseURL: preset.baseURL,
      model: preset.models[0] || '',
    });
  };

  const handleSave = () => {
    updateConfig(localConfig);
    setOpen(false);
  };

  const handleTest = async () => {
    if (!localConfig.apiKey || !localConfig.baseURL) {
      alert('请先填写 API Key 和 Base URL');
      return;
    }

    setTestStatus('testing');
    
    try {
      const response = await fetch('/api/test-ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          provider: localConfig.provider,
          apiKey: localConfig.apiKey,
          baseURL: localConfig.baseURL,
          model: localConfig.model,
        }),
      });

      if (response.ok) {
        setTestStatus('success');
        setTimeout(() => setTestStatus('idle'), 3000);
      } else {
        setTestStatus('error');
        setTimeout(() => setTestStatus('idle'), 3000);
      }
    } catch (error) {
      setTestStatus('error');
      setTimeout(() => setTestStatus('idle'), 3000);
    }
  };

  const currentPreset = providerPresets[localConfig.provider];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Settings className="w-4 h-4" />
          AI 配置
          {config.enabled && <Badge variant="default" className="ml-1 bg-green-500">已启用</Badge>}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>AI 助手配置</DialogTitle>
          <DialogDescription>
            配置您的 AI 模型提供商和 API 密钥，启用智能助手功能
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* 启用开关 */}
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="ai-enabled" className="text-base">启用 AI 助手</Label>
              <p className="text-sm text-slate-500">开启后将在每个步骤中提供智能指导</p>
            </div>
            <Switch
              id="ai-enabled"
              checked={localConfig.enabled}
              onCheckedChange={(checked) => setLocalConfig({ ...localConfig, enabled: checked })}
            />
          </div>

          {/* API 提供商选择 */}
          <div className="space-y-2">
            <Label>API 提供商</Label>
            <Select
              value={localConfig.provider}
              onValueChange={(value) => handleProviderChange(value as AIProvider)}
            >
              <SelectTrigger>
                <SelectValue placeholder="选择 API 提供商" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="302ai">
                  <div className="flex items-center gap-2">
                    302.AI
                    <Badge variant="secondary" className="text-xs">推荐</Badge>
                  </div>
                </SelectItem>
                <SelectItem value="siliconflow">硅基流动</SelectItem>
                <SelectItem value="openai">OpenAI</SelectItem>
                <SelectItem value="deepseek">DeepSeek</SelectItem>
                <SelectItem value="zhipu">智谱AI (GLM)</SelectItem>
                <SelectItem value="custom">自定义</SelectItem>
              </SelectContent>
            </Select>

            {/* 提供商信息和链接 */}
            <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg">
              <p className="text-sm">
                {localConfig.provider === '302ai' && (
                  <>
                    <strong>302.AI</strong> - 一站式 AI 应用平台，支持多种模型
                    <a
                      href="https://302.ai/?ref=P66Qe3"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline ml-2 inline-flex items-center gap-1"
                    >
                      获取 API Key <ExternalLink className="w-3 h-3" />
                    </a>
                  </>
                )}
                {localConfig.provider === 'siliconflow' && (
                  <>
                    <strong>硅基流动</strong> - 高性能 AI 推理平台
                    <a
                      href="https://siliconflow.cn/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline ml-2 inline-flex items-center gap-1"
                    >
                      获取 API Key <ExternalLink className="w-3 h-3" />
                    </a>
                  </>
                )}
                {localConfig.provider === 'openai' && (
                  <>
                    <strong>OpenAI</strong> - GPT 系列模型的官方提供商
                    <a
                      href="https://platform.openai.com/api-keys"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline ml-2 inline-flex items-center gap-1"
                    >
                      获取 API Key <ExternalLink className="w-3 h-3" />
                    </a>
                  </>
                )}
                {localConfig.provider === 'deepseek' && (
                  <>
                    <strong>DeepSeek</strong> - 性价比极高的国产大模型
                    <a
                      href="https://platform.deepseek.com/api_keys"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline ml-2 inline-flex items-center gap-1"
                    >
                      获取 API Key <ExternalLink className="w-3 h-3" />
                    </a>
                  </>
                )}
                {localConfig.provider === 'zhipu' && (
                  <>
                    <strong>智谱AI</strong> - GLM 系列模型
                    <a
                      href="https://open.bigmodel.cn/usercenter/apikeys"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline ml-2 inline-flex items-center gap-1"
                    >
                      获取 API Key <ExternalLink className="w-3 h-3" />
                    </a>
                  </>
                )}
              </p>
            </div>
          </div>

          {/* API Key */}
          <div className="space-y-2">
            <Label htmlFor="api-key">API Key</Label>
            <Input
              id="api-key"
              type="password"
              placeholder="sk-..."
              value={localConfig.apiKey}
              onChange={(e) => setLocalConfig({ ...localConfig, apiKey: e.target.value })}
            />
            <p className="text-xs text-slate-500">
              您的 API Key 仅保存在浏览器本地，不会上传到服务器
            </p>
          </div>

          {/* Base URL */}
          <div className="space-y-2">
            <Label htmlFor="base-url">Base URL</Label>
            <Input
              id="base-url"
              placeholder="https://api.example.com/v1"
              value={localConfig.baseURL}
              onChange={(e) => setLocalConfig({ ...localConfig, baseURL: e.target.value })}
              disabled={localConfig.provider !== 'custom'}
            />
            <p className="text-xs text-slate-500">
              {localConfig.provider !== 'custom' 
                ? '已自动设置，如需修改请选择"自定义"' 
                : '输入自定义 API 的 Base URL'}
            </p>
          </div>

          {/* 模型选择 */}
          <div className="space-y-2">
            <Label>模型</Label>
            {currentPreset.models.length > 0 ? (
              <AIModelSelect
                provider={localConfig.provider}
                value={localConfig.model}
                onChange={(value) => setLocalConfig({ ...localConfig, model: value })}
              />
            ) : (
              <Input
                placeholder="输入模型名称"
                value={localConfig.model}
                onChange={(e) => setLocalConfig({ ...localConfig, model: e.target.value })}
              />
            )}
            <p className="text-xs text-slate-500">
              {localConfig.provider === 'siliconflow' && '💡 推荐：DeepSeek-V3 或 Qwen2.5-72B（性价比高）'}
              {localConfig.provider === '302ai' && '💡 推荐：deepseek-chat 或 claude-3-5-sonnet（综合性能好）'}
              {localConfig.provider === 'openai' && '💡 推荐：gpt-4o 或 gpt-4o-mini（最新模型）'}
              {localConfig.provider === 'deepseek' && '💡 推荐：deepseek-chat（通用对话）'}
              {localConfig.provider === 'zhipu' && '💡 推荐：glm-4-plus（最强版本）'}
            </p>
          </div>

          {/* 测试连接按钮 */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={handleTest}
              disabled={testStatus === 'testing' || !localConfig.apiKey}
            >
              {testStatus === 'testing' && '测试中...'}
              {testStatus === 'success' && (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  连接成功
                </>
              )}
              {testStatus === 'error' && '连接失败，请检查配置'}
              {testStatus === 'idle' && '测试连接'}
            </Button>
            {testStatus === 'success' && (
              <span className="text-sm text-green-600">✓ API 配置正确</span>
            )}
            {testStatus === 'error' && (
              <span className="text-sm text-red-600">✗ 请检查 API Key 和配置</span>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            取消
          </Button>
          <Button onClick={handleSave}>
            保存配置
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

