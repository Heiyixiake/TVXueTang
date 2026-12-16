import { CloudDownload, KeyRound, Palette, ShieldCheck, Tv, Users, Volume2 } from 'lucide-react';

export type SectionId =
  | 'device'
  | 'children'
  | 'keepalive'
  | 'display'
  | 'update'
  | 'security'
  | 'integration'
  | 'logs'
  | 'ai'
  | 'speech';

// 家长端设置分区元数据单独放在轻量模块里：侧边栏、路由与全局搜索只依赖它，
// 不用把整个设置页（设备面板、朗读、备份等）打进首屏包。
export const sections: {
  id: SectionId;
  title: string;
  icon: any;
  group: 'daily' | 'system' | 'advanced';
}[] = [
  { id: 'keepalive', title: '权限修复', icon: ShieldCheck, group: 'daily' },
  { id: 'device', title: '设备状态', icon: Tv, group: 'daily' },
  { id: 'children', title: '孩子管理', icon: Users, group: 'daily' },
  { id: 'speech', title: '朗读设置', icon: Volume2, group: 'daily' },
  { id: 'display', title: '显示设置', icon: Palette, group: 'daily' },
  { id: 'security', title: '安全密码', icon: KeyRound, group: 'system' },
  { id: 'update', title: '检查更新', icon: CloudDownload, group: 'system' },
];
