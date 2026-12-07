// 黑苹果驱动链接数据
// 分类: audio(声卡) | network(网卡) | gpu(显卡) | usb(USB) | storage(存储) | boot(引导) | misc(其他)

const DRIVER_DATA = [
  // ===== 声卡 (Audio) =====
  {
    name: "AppleALC",
    description: "最常用的黑苹果声卡驱动，支持大量 ALC 系列声卡，通过 codec ID 配置即可驱动。",
    url: "https://github.com/acidanthera/AppleALC",
    source: "acidanthera",
    category: "audio"
  },
  {
    name: "VoodooHDA",
    description: "传统 macOS 声卡驱动，支持 Intel HDA 音频控制器，适合无法使用 AppleALC 的场景。",
    url: "https://github.com/VoodooHDA/VoodooHDA",
    source: "VoodooHDA",
    category: "audio"
  },
  {
    name: "CoralHDA",
    description: "基于 VoodooHDA 改进的 HDA 驱动，修正了部分兼容性与稳定性问题。",
    url: "https://github.com/CoralOS/CoralHDA",
    source: "CoralOS",
    category: "audio"
  },
  {
    name: "NootedRed",
    description: "AMD 平台专用驱动，修复 AMD 核显与音频设备在 macOS 下的功能缺失问题。",
    url: "https://github.com/shivamsouravjha/NootedRed",
    source: "shivamsouravjha",
    category: "audio"
  },

  // ===== 网卡 (Network) =====
  {
    name: "AirPortBrcmNMAC",
    description: "为 Broadcom BCMNMAC 系列网卡提供 AirPort 蓝牙/Wi-Fi 支持，适用于 macOS。",
    url: "https://github.com/acidanthera/AirPortBrcmNMAC",
    source: "acidanthera",
    category: "network"
  },
  {
    name: "AirPortBrcm3299",
    description: "为 Broadcom BCM4322/BCM4331 (PCI ID 14e4:4329/4331) 提供 AirPort 驱动支持。",
    url: "https://github.com/acidanthera/AirPortBrcm3299",
    source: "acidanthera",
    category: "network"
  },
  {
    name: "BroadcomNetBCMWL",
    description: "Broadcom BCM94322/BCM94335 系列网卡驱动，提供有线网络支持。",
    url: "https://github.com/acidanthera/BroadcomNetBCMWL",
    source: "acidanthera",
    category: "network"
  },
  {
    name: "BroadcomNet958",
    description: "Broadcom BCM57785/BCM57786 (PCI ID 14e4:1658) 网卡驱动，支持以太网。",
    url: "https://github.com/acidanthera/BroadcomNet958",
    source: "acidanthera",
    category: "network"
  },
  {
    name: "USB-Ethernet-AX88179",
    description: "基于 ASIX AX88179 芯片的 USB 千兆以太网驱动，黑苹果免驱或需补丁即可使用。",
    url: "https://github.com/Realtek-Corp/ax88179_178a",
    source: "Realtek-Corp",
    category: "network"
  },

  // ===== 显卡 (GPU) =====
  {
    name: "WhateverGreen",
    description: "黑苹果核心显卡驱动，支持 Intel 核显的加速、补丁与修复，几乎所有 Intel 机型必备。",
    url: "https://github.com/acidanthera/WhateverGreen",
    source: "acidanthera",
    category: "gpu"
  },
  {
    name: "AMDGPUCatalog",
    description: "收集 AMD GPU 在 macOS 下的固件与驱动补丁，用于识别和驱动部分 AMD 显卡。",
    url: "https://github.com/Corteva/AMDGPUCatalog",
    source: "Corteva",
    category: "gpu"
  },
  {
    name: "gfx_igfx_apple_ram",
    description: "用于共享显存与外接显示器的补丁工具，配合 WhateverGreen 使用。",
    url: "https://github.com/gfxrs/gfx_igfx_apple_ram",
    source: "gfxrs",
    category: "gpu"
  },

  // ===== USB (USB 控制器) =====
  {
    name: "USBToolBox",
    description: "强大的 USB 定制工具，用于生成与修补 USB 端口映射 (UsbTreeTop)，解决 USB 接口识别问题。",
    url: "https://github.com/USBToolBox/kext",
    source: "USBToolBox",
    category: "usb"
  },
  {
    name: "XHCI-unlimited",
    description: "解除 XHCI 控制器的端口数量限制，支持更多 USB 端口的识别与驱动。",
    url: "https://github.com/nmlorg/xhci-unlimited",
    source: "nmlorg",
    category: "usb"
  },

  // ===== 存储 (Storage) =====
  {
    name: "NVMeFix",
    description: "修复 NVMe 固态硬盘在 macOS 下的休眠与功耗问题，提升兼容性与稳定性。",
    url: "https://github.com/acidanthera/NVMeFix",
    source: "acidanthera",
    category: "storage"
  },
  {
    name: "ATAPortPro",
    description: "为 ATA/SATA 硬盘提供补丁支持，修复部分主板 SATA 控制器的识别问题。",
    url: "https://github.com/vit9696/ATAPortPro",
    source: "vit9696",
    category: "storage"
  },

  // ===== 引导 (Boot) =====
  {
    name: "OpenCore",
    description: "目前主流的 macOS 引导工具，安全启动引导器，支持大量机型与高级配置。",
    url: "https://github.com/acidanthera/OpenCorePkg",
    source: "acidanthera",
    category: "boot"
  },
  {
    name: "OpenCore Legacy Patcher",
    description: "为老机型提供 macOS 升级支持，通过 OpenCore 注入补丁使旧硬件运行新版 macOS。",
    url: "https://github.com/dortania/OpenCore-Legacy-Patcher",
    source: "Dortania",
    category: "boot"
  },
  {
    name: "Clover",
    description: "经典的 UEFI 引导器，支持 macOS、Windows、Linux 多系统引导，配置灵活。",
    url: "https://github.com/CloverHacky/Clover",
    source: "CloverHacky",
    category: "boot"
  },

  // ===== 其他 (Misc) =====
  {
    name: "Lilu",
    description: "核心补丁引擎，是 AppleALC、WhateverGreen 等众多 Kext 的依赖基础，必备组件。",
    url: "https://github.com/acidanthera/Lilu",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "VirtualSMC",
    description: "模拟 Apple SMC (系统管理控制器)，让非 Apple 硬件被 macOS 识别为 Mac。",
    url: "https://github.com/acidanthera/VirtualSMC",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "SMCBatteryManager",
    description: "电池管理驱动，为黑苹果笔记本提供电池状态、电量与充放电控制。",
    url: "https://github.com/acidanthera/SMCBatteryManager",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "SMCSuperSensors",
    description: "传感器驱动，提供温度、电压、风扇转速等硬件监控数据的读取。",
    url: "https://github.com/acidanthera/SMCSuperSensors",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "SMCAMDProcessor",
    description: "AMD 处理器的 SMC 驱动，提供 CPU 状态、温度与频率监控。",
    url: "https://github.com/acidanthera/SMCAMDProcessor",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "restartsniper",
    description: "抑制 macOS 在非 Apple 硬件上的异常重启与崩溃提示，提升稳定性。",
    url: "https://github.com/acidanthera/restartsniper",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "cpu_frequency_spoof",
    description: "修复 CPU 频率识别，避免 macOS 因检测不到 CPU 频率而卡顿或异常。",
    url: "https://github.com/xiaojunxx/cpu_frequency_spoof",
    source: "xiaojunxx",
    category: "misc"
  },
  {
    name: "Dortania 安装指南",
    description: "Dortania 维护的 OpenCore 安装文档，涵盖从配置到安装的完整黑苹果教程。",
    url: "https://dortania.github.io/",
    source: "Dortania",
    category: "misc"
  },
  {
    name: "HackintoStrings",
    description: "黑苹果字符串集合，收录各机型的 config.plist 与驱动配置参考，方便查阅。",
    url: "https://github.com/hackintosh/hackintoStrings",
    source: "hackintosh",
    category: "misc"
  }
];

// 分类名称映射
const CATEGORY_NAMES = {
  audio: "声卡",
  network: "网卡",
  gpu: "显卡",
  usb: "USB",
  storage: "存储",
  boot: "引导",
  misc: "其他"
};

// 分类标签样式类
const CATEGORY_TAG_CLASS = {
  audio: "tag-audio",
  network: "tag-network",
  gpu: "tag-gpu",
  usb: "tag-usb",
  storage: "tag-storage",
  boot: "tag-boot",
  misc: "tag-misc"
};
