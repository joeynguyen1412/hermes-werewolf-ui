import {
  IconActivity,
  IconAdjustmentsHorizontal,
  IconAlertCircle,
  IconAlertTriangle,
  IconArchive,
  IconArrowDown,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUp,
  IconArrowUpRight,
  IconArrowsExchange,
  IconBell,
  IconBolt,
  IconBox,
  IconBrain,
  IconBug,
  IconCalendar,
  IconCheck,
  IconChecks,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconCircleCheckFilled,
  IconCircleDot,
  IconCircleFilled,
  IconCircleX,
  IconClock,
  IconCloudDownload,
  IconCode,
  IconCommand,
  IconCompass,
  IconCopy,
  IconCpu,
  IconCreditCard,
  IconDeviceDesktop,
  IconDeviceFloppy,
  IconDots,
  IconDotsVertical,
  IconEdit,
  IconExternalLink,
  IconEye,
  IconEyeOff,
  IconFile,
  IconFiles,
  IconFilter,
  IconFolder,
  IconFolderOpen,
  IconFolderPlus,
  IconGitBranch,
  IconGitPullRequest,
  IconGlobe,
  IconGripVertical,
  IconHelpCircle,
  IconHome,
  IconInbox,
  IconKey,
  IconKeyboard,
  IconLayersSubtract,
  IconLayoutSidebar,
  IconListCheck,
  IconListDetails,
  IconLoader2,
  IconLock,
  IconMaximize,
  IconMenu2,
  IconMessage,
  IconMessages,
  IconMicrophone,
  IconMinimize,
  IconMinus,
  IconPalette,
  IconPaperclip,
  IconPin,
  IconPinned,
  IconPlayerPause,
  IconPlayerPlay,
  IconPlayerSkipForward,
  IconPlayerStop,
  IconPlug,
  IconPlus,
  IconPuzzle,
  IconRefresh,
  IconRobot,
  IconRotate2,
  IconServer,
  IconSettings,
  IconShield,
  IconSparkles,
  IconSquareRoundedX,
  IconStarFilled,
  IconTarget,
  IconTerminal2,
  IconTextSize,
  IconTrash,
  IconUser,
  IconUsers,
  IconX,
  type Icon
} from '@tabler/icons-react'
import type * as React from 'react'

import { cn } from '@/lib/utils'

const CODICON_TO_TABLER: Record<string, Icon> = {
  account: IconUser,
  add: IconPlus,
  agent: IconRobot,
  archive: IconArchive,
  'arrow-down': IconArrowDown,
  'arrow-left': IconArrowLeft,
  'arrow-right': IconArrowRight,
  'arrow-small-right': IconArrowRight,
  'arrow-swap': IconArrowsExchange,
  'arrow-up': IconArrowUp,
  'arrow-up-right': IconArrowUpRight,
  attach: IconPaperclip,
  bell: IconBell,
  bug: IconBug,
  calendar: IconCalendar,
  check: IconCheck,
  'check-all': IconChecks,
  checklist: IconListCheck,
  'chevron-down': IconChevronDown,
  'chevron-left': IconChevronLeft,
  'chevron-right': IconChevronRight,
  chip: IconCpu,
  'chrome-close': IconX,
  'chrome-minimize': IconMinus,
  close: IconX,
  'cloud-download': IconCloudDownload,
  comment: IconMessage,
  'comment-discussion': IconMessages,
  compass: IconCompass,
  copy: IconCopy,
  'credit-card': IconCreditCard,
  dash: IconMinus,
  'debug-breakpoint-data-unverified': IconCircleDot,
  'debug-continue': IconPlayerPlay,
  'debug-disconnect': IconPlug,
  'debug-pause': IconPlayerPause,
  'debug-restart': IconRefresh,
  'debug-step-over': IconPlayerSkipForward,
  'debug-stop': IconPlayerStop,
  'device-camera': IconDeviceDesktop,
  'device-desktop': IconDeviceDesktop,
  discard: IconRotate2,
  edit: IconEdit,
  ellipsis: IconDots,
  'empty-window': IconMaximize,
  error: IconCircleX,
  extensions: IconPuzzle,
  eye: IconEye,
  'eye-closed': IconEyeOff,
  file: IconFile,
  files: IconFiles,
  filter: IconFilter,
  folder: IconFolder,
  'folder-opened': IconFolderOpen,
  gear: IconSettings,
  'git-branch': IconGitBranch,
  'git-pull-request': IconGitPullRequest,
  globe: IconGlobe,
  graph: IconActivity,
  gripper: IconGripVertical,
  home: IconHome,
  hubot: IconRobot,
  inbox: IconInbox,
  json: IconCode,
  'kebab-vertical': IconDotsVertical,
  key: IconKey,
  layers: IconLayersSubtract,
  'link-external': IconExternalLink,
  'list-filter': IconAdjustmentsHorizontal,
  'list-unordered': IconListDetails,
  loading: IconLoader2,
  lock: IconLock,
  mic: IconMicrophone,
  'new-folder': IconFolderPlus,
  organization: IconUsers,
  package: IconBox,
  'pass-filled': IconCircleCheckFilled,
  pin: IconPin,
  pinned: IconPinned,
  play: IconPlayerPlay,
  project: IconBox,
  pulse: IconActivity,
  question: IconHelpCircle,
  'record-keys': IconKeyboard,
  refresh: IconRefresh,
  remote: IconServer,
  reply: IconMessage,
  repo: IconFolder,
  robot: IconRobot,
  'root-folder': IconFolderOpen,
  save: IconDeviceFloppy,
  'screen-normal': IconMinimize,
  'settings-gear': IconSettings,
  shield: IconShield,
  sparkle: IconSparkles,
  'split-horizontal': IconLayoutSidebar,
  'star-full': IconStarFilled,
  'stop-circle': IconSquareRoundedX,
  'symbol-color': IconPalette,
  'symbol-misc': IconBrain,
  sync: IconRefresh,
  target: IconTarget,
  terminal: IconTerminal2,
  'text-size': IconTextSize,
  'three-bars': IconMenu2,
  trash: IconTrash,
  'verified-filled': IconCircleCheckFilled,
  warning: IconAlertTriangle,
  watch: IconClock,
  zap: IconBolt
}

export interface CodiconProps extends React.HTMLAttributes<HTMLElement> {
  name: string
  size?: number | string
  spinning?: boolean
}

export function Codicon({ className, name, size, spinning, style, ...props }: CodiconProps) {
  const TablerIcon = CODICON_TO_TABLER[name]

  if (TablerIcon) {
    const numericSize = typeof size === 'number' ? size : undefined
    return (
      <TablerIcon
        aria-hidden="true"
        className={cn(
          'inline-block shrink-0 align-middle',
          spinning && 'animate-spin',
          name === 'debug-breakpoint-data-unverified' && 'opacity-70',
          className
        )}
        size={numericSize ?? '1em'}
        stroke={1.75}
        style={{ ...(typeof size === 'string' && size !== '1em' && size !== '' ? { width: size, height: size } : {}), ...style }}
        {...(props as React.SVGProps<SVGSVGElement>)}
      />
    )
  }

  return (
    <i
      aria-hidden="true"
      className={cn('codicon', `codicon-${name}`, spinning && 'codicon-modifier-spin', className)}
      style={{ ...(size != null && size !== '' ? { fontSize: size } : {}), ...style }}
      {...props}
    />
  )
}

/** Wrap a Tabler-backed codicon for nav rows that expect `IconComponent`. */
export function codiconIcon(name: string): Icon {
  const TablerIcon = CODICON_TO_TABLER[name]
  if (TablerIcon) {
    return TablerIcon
  }

  function CodiconIcon({ className }: { className?: string }) {
    return <Codicon aria-hidden className={cn('leading-none', className)} name={name} size="1em" />
  }

  CodiconIcon.displayName = `Codicon(${name})`

  return CodiconIcon as Icon
}
