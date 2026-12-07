// 黑苹果驱动链接数据
// 分类: audio(声卡) | network(网卡/Wi-Fi) | gpu(显卡) | usb(USB) | input(输入设备) | storage(存储) | boot(引导) | misc(其他)

const DRIVER_DATA = [
  // ===== 声卡 (Audio) =====
  {
    name: "AppleALC",
    description: "最常用的黑苹果声卡驱动，支持大量 ALC 系列声卡，通过 codec ID 配置即可驱动。",
    url: "https://github.com/acidanthera/AppleALC",
    source: "acidanthera",
    category: "audio"
  },

  // ===== 网卡 / Wi-Fi (Network) =====
  {
    name: "itlwm",
    description: "Intel 无线网卡驱动，支持 AX200/AX210/BE200 等 Intel Wi-Fi 网卡，需搭配 HeliPort 客户端连接网络；项目同时提供 AirportItlwm 变体。",
    url: "https://github.com/OpenIntelWireless/itlwm",
    source: "OpenIntelWireless",
    category: "network"
  },
  {
    name: "AirportItlwm",
    description: "itlwm 的 AirPort 版本，使用 macOS 原生 Wi-Fi 菜单，支持 AirDrop/隔空投送；请按系统版本选择对应构建，新版 macOS 需额外补丁配合。",
    url: "https://github.com/OpenIntelWireless/itlwm",
    source: "OpenIntelWireless",
    category: "network"
  },
  {
    name: "HeliPort",
    description: "itlwm 官方配套的 Wi-Fi 客户端，提供菜单栏图标、扫描与连接网络等功能，配合 itlwm 驱动使用。",
    url: "https://github.com/OpenIntelWireless/HeliPort",
    source: "OpenIntelWireless",
    category: "network"
  },
  {
    name: "ForbiddenItlwm",
    description: "itlwm 的分支版本，沿用原生 AirPort 菜单体验，为受限制的 Intel Wi-Fi 网卡提供 AirPort 风格驱动，兼容较新版本 macOS。",
    url: "https://github.com/retropineaple/ForbiddenItlwm",
    source: "retropineaple",
    category: "network"
  },
  {
    name: "AirportBrcmFixup",
    description: "Broadcom BCM43xx 系列 Wi-Fi 卡的 Lilu 插件，修复 5GHz 频段、AirDrop、国家代码与睡眠唤醒问题；Sonoma 及更新系统需配合 OCLP 安装 IOSkywalkFamily / IO80211FamilyLegacy 补丁。",
    url: "https://github.com/acidanthera/AirportBrcmFixup",
    source: "acidanthera",
    category: "network"
  },
  {
    name: "BrcmPatchRAM",
    description: "博通蓝牙固件注入驱动，常与 BCM43xx 二合一 Wi-Fi/蓝牙卡搭配使用，解决蓝牙无法加载与 AirDrop 等功能缺失问题。",
    url: "https://github.com/acidanthera/BrcmPatchRAM",
    source: "acidanthera",
    category: "network"
  },
  {
    name: "BrcmPatchRAM3",
    description: "博通蓝牙固件上传驱动（macOS 10.14 及以后），是 BrcmPatchRAM 的现代版本，为博通蓝牙卡注入固件以恢复蓝牙功能。",
    url: "https://github.com/acidanthera/BrcmPatchRAM",
    source: "acidanthera",
    category: "network"
  },
  {
    name: "BrcmFirmwareData",
    description: "BrcmPatchRAM 仓库配套的固件数据文件，存储各博通蓝牙卡的固件，供 BrcmPatchRAM 系列驱动注入使用。",
    url: "https://github.com/acidanthera/BrcmPatchRAM",
    source: "acidanthera",
    category: "network"
  },
  {
    name: "BlueToolFixup",
    description: "博通蓝牙修复插件，用于 macOS Monterey 及更新系统的蓝牙驱动，替代旧的蓝牙注入方式。",
    url: "https://github.com/acidanthera/BrcmPatchRAM",
    source: "acidanthera",
    category: "network"
  },
  {
    name: "IntelBluetoothFirmware",
    description: "Intel 蓝牙固件驱动，通常与 Intel Wi-Fi 二合一网卡（AX200/AX210 等）搭配使用，恢复蓝牙及 AirDrop/连续互通功能。",
    url: "https://github.com/OpenIntelWireless/IntelBluetoothFirmware",
    source: "OpenIntelWireless",
    category: "network"
  },
  {
    name: "IntelBTPatcher",
    description: "Intel 蓝牙补丁驱动，配合 IntelBluetoothFirmware 使用，修复蓝牙设备识别与功能。",
    url: "https://github.com/OpenIntelWireless/IntelBluetoothFirmware",
    source: "OpenIntelWireless",
    category: "network"
  },
  {
    name: "IntelBluetoothInjector",
    description: "Intel 蓝牙注入驱动，仅适用于 macOS 10.15 及更早版本，新系统请改用 BlueToolFixup 或固件方案。",
    url: "https://github.com/OpenIntelWireless/IntelBluetoothFirmware",
    source: "OpenIntelWireless",
    category: "network"
  },
  {
    name: "IOSkywalkFamily",
    description: "OCLP 提供的 Wi-Fi 补丁家族，Sonoma 及更新系统下为博通 Wi-Fi 卡提供兼容支持，随 OpenCore Legacy Patcher 分发。",
    url: "https://github.com/dortania/OpenCore-Legacy-Patcher/tree/main/payloads/Kexts/Wifi",
    source: "Dortania",
    category: "network"
  },
  {
    name: "IO80211FamilyLegacy",
    description: "OCLP 提供的 80211 旧版框架补丁，使旧版 Wi-Fi 驱动在新版 macOS 上可用，Sonoma+ 博通卡必需，另有 laobamac/OCLP-Mod 分支。",
    url: "https://github.com/dortania/OpenCore-Legacy-Patcher/tree/main/payloads/Kexts/Wifi",
    source: "Dortania",
    category: "network"
  },
  {
    name: "RealtekRTL8111",
    description: "Realtek RTL8111 系列有线网卡驱动，为黑苹果提供千兆以太网支持。",
    url: "https://github.com/Mieze/RTL8111_driver_for_OS_X",
    source: "Mieze",
    category: "network"
  },
  {
    name: "HoRNDIS",
    description: "USB 共享网络驱动，支持通过 USB 连接安卓等设备共享网络，实现有线网络共享。",
    url: "https://github.com/jwise/HoRNDIS",
    source: "jwise",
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
    name: "NullMoth NVIDIA Driver",
    description: "面向 macOS 15 Sequoia 的英伟达显卡开源驱动，为 GTX 16 及 RTX 20~50 系（Turing 及更新架构）显卡提供 Metal 图形加速，支持黑苹果与 Intel Mac。",
    url: "https://github.com/nullmoth/nvidia-macos-driver",
    source: "nullmoth",
    category: "gpu"
  },

  // ===== USB (USB 控制器 / 端口映射) =====
  {
    name: "USBToolBox",
    description: "强大的 USB 定制工具，用于生成与修补 USB 端口映射 (UsbTreeTop)，解决 USB 接口识别问题。",
    url: "https://github.com/USBToolBox/kext",
    source: "USBToolBox",
    category: "usb"
  },
  {
    name: "USBInjectAll",
    description: "早期的 USB 注入驱动，为非原生 USB 控制器提供支持，现已停更，建议改用 USBToolBox 方案。",
    url: "https://github.com/RehabMan/OS-X-USB-Inject-All",
    source: "RehabMan",
    category: "usb"
  },
  {
    name: "XHCI-unsupported",
    description: "为不被原生支持的 XHCI 控制器提供驱动，是 USBInjectAll 仓库的子目录组件，用于非原生 USB 主控。",
    url: "https://github.com/RehabMan/OS-X-USB-Inject-All/tree/master/XHCI-unsupported.kext",
    source: "RehabMan",
    category: "usb"
  },
  {
    name: "USBMap",
    description: "corpnewt 的 USB 端口映射脚本生成的驱动（Catalina 及以后），用于定制 USB 端口属性，实现接口识别。",
    url: "https://github.com/corpnewt/USBMap",
    source: "corpnewt",
    category: "usb"
  },
  {
    name: "USBMapLegacy",
    description: "USBMap 的 legacy 输出版本（AppleUSBMergeNub，适用于 Mojave 及更早系统），用于旧系统的端口映射。",
    url: "https://github.com/corpnewt/USBMap",
    source: "corpnewt",
    category: "usb"
  },
  {
    name: "USBPorts",
    description: "Hackintool 定制 USB 后生成的端口映射驱动，非独立项目，随 Hackintool 工具使用。",
    url: "https://github.com/headkaze/Hackintool",
    source: "headkaze",
    category: "usb"
  },
  {
    name: "UTBMap",
    description: "USBToolBox 工具在 Windows/macOS 下生成的端口映射文件，配合 USBToolBox.kext 使用。",
    url: "https://github.com/USBToolBox/tool",
    source: "USBToolBox",
    category: "usb"
  },

  // ===== 输入设备 (Input: 键盘 / 触摸板) =====
  {
    name: "VoodooPS2Controller",
    description: "PS/2 键盘与触摸板驱动，为非 Apple 硬件提供键盘和触摸板输入支持，是黑苹果基础输入驱动。",
    url: "https://github.com/acidanthera/VoodooPS2",
    source: "acidanthera",
    category: "input"
  },
  {
    name: "VoodooI2C",
    description: "I2C 触摸板主驱动，支持 I2C 总线的触摸板设备，是笔记本触摸板方案的核心。",
    url: "https://github.com/VoodooI2C/VoodooI2C",
    source: "VoodooI2C",
    category: "input"
  },
  {
    name: "VoodooI2CHID",
    description: "VoodooI2C 仓库的 HID 插件，处理触摸板的 HID 事件，配合 VoodooI2C 主驱动使用。",
    url: "https://github.com/VoodooI2C/VoodooI2C",
    source: "VoodooI2C",
    category: "input"
  },
  {
    name: "VoodooI2CELAN",
    description: "VoodooI2C 仓库的 ELAN 触摸板插件，专为 ELAN 触控芯片提供支持。",
    url: "https://github.com/VoodooI2C/VoodooI2C",
    source: "VoodooI2C",
    category: "input"
  },
  {
    name: "VoodooSMBus",
    description: "SMBus 触摸板驱动，支持通过 SMBus 总线的触摸板，常用于 ThinkPad 等机型。",
    url: "https://github.com/VoodooSMBus/VoodooSMBus",
    source: "VoodooSMBus",
    category: "input"
  },
  {
    name: "VoodooRMI",
    description: "Synaptics RMI4 触摸板驱动，支持 RMI4 总线的 Synaptics 触摸板设备。",
    url: "https://github.com/VoodooSMBus/VoodooRMI",
    source: "VoodooSMBus",
    category: "input"
  },

  // ===== 存储 (Storage) =====
  {
    name: "NVMeFix",
    description: "修复 NVMe 固态硬盘在 macOS 下的休眠与功耗问题，提升兼容性与稳定性。",
    url: "https://github.com/acidanthera/NVMeFix",
    source: "acidanthera",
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

  // ===== 其他 (Misc: 基础补丁 / 传感器等) =====
  {
    name: "Lilu",
    description: "核心补丁引擎，是 AppleALC、WhateverGreen 等众多 Kext 的依赖基础，必备组件。",
    url: "https://github.com/acidanthera/Lilu",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "VirtualSMC",
    description: "模拟 Apple SMC (系统管理控制器)，让非 Apple 硬件被 macOS 识别为 Mac，是 SMC 系列驱动的主 kext。",
    url: "https://github.com/acidanthera/VirtualSMC",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "SMCProcessor",
    description: "VirtualSMC 仓库的插件，处理 SMC 处理器相关传感器，为系统提供硬件监控支持。",
    url: "https://github.com/acidanthera/VirtualSMC",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "SMCSuperIO",
    description: "VirtualSMC 仓库的插件，支持 SuperIO 芯片的传感器读取，用于风扇转速等监控。",
    url: "https://github.com/acidanthera/VirtualSMC",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "SMCBatteryManager",
    description: "VirtualSMC 仓库的插件，为笔记本提供电池信息与电量管理，显示电池状态。",
    url: "https://github.com/acidanthera/VirtualSMC",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "SMCLightSensor",
    description: "VirtualSMC 仓库的插件，提供环境光传感器支持，实现屏幕自动亮度调节。",
    url: "https://github.com/acidanthera/VirtualSMC",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "FakeSMC",
    description: "早期的 SMC 模拟驱动，已被 VirtualSMC 取代；现多使用 CloverHackyColor/HWSensors 等维护分支。",
    url: "https://github.com/kozlek/HWSensors",
    source: "kozlek",
    category: "misc"
  },
  {
    name: "CPUFriend",
    description: "CPU 电源管理驱动，配合 CPUFriendDataProvider 提供 CPU 性能调节数据，优化功耗。",
    url: "https://github.com/acidanthera/CPUFriend",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "CPUFriendDataProvider",
    description: "由 CPUFriendFriend 脚本生成的配套数据驱动，为 CPUFriend 提供具体机型的电源参数。",
    url: "https://github.com/acidanthera/CPUFriend",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "CpuTscSync",
    description: "TSC 时钟同步驱动，解决多核 CPU 的 TSC 同步问题，防止卡顿与内核 panic。",
    url: "https://github.com/acidanthera/CpuTscSync",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "RestrictEvents",
    description: "限制事件驱动，屏蔽内存超量、CPU 型号等会触发警告或阻断的提示，支持 revpatch 屏蔽。",
    url: "https://github.com/acidanthera/RestrictEvents",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "AMFIPass",
    description: "苹果移动设备框架绕过补丁（闭源二进制），随 OpenCore Legacy Patcher 分发，用于新版系统兼容。",
    url: "https://github.com/dortania/OpenCore-Legacy-Patcher/tree/main/payloads/Kexts/Acidanthera",
    source: "Dortania",
    category: "misc"
  },
  {
    name: "RTCMemoryFixup",
    description: "RTC/CMOS 内存冲突修复驱动，解决实时时钟与内存映射的冲突问题。",
    url: "https://github.com/acidanthera/RTCMemoryFixup",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "HibernationFixup",
    description: "休眠与唤醒修复驱动，解决黑苹果休眠、睡眠唤醒相关的兼容性问题。",
    url: "https://github.com/acidanthera/HibernationFixup",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "BrightnessKeys",
    description: "键盘亮度快捷键驱动，为笔记本键盘的亮度调节键提供功能支持。",
    url: "https://github.com/acidanthera/BrightnessKeys",
    source: "acidanthera",
    category: "misc"
  },
  {
    name: "ECEnabler",
    description: "嵌入式控制器驱动，用于读取超过 8 位的 EC 字段，解决电池信息读取问题。",
    url: "https://github.com/1Revenger1/ECEnabler",
    source: "1Revenger1",
    category: "misc"
  },
  {
    name: "ACPIBatteryManager",
    description: "ACPI 电池管理驱动（RehabMan 方案），为 ACPI 电池提供电量显示，已停更。",
    url: "https://github.com/RehabMan/OS-X-ACPI-Battery-Driver",
    source: "RehabMan",
    category: "misc"
  },
  {
    name: "ClevoService",
    description: "蓝天（Clevo）模具服务驱动，提供键盘背光与风扇控制，针对蓝天笔记本方案。",
    url: "https://github.com/FreeJHack/ClevoService",
    source: "FreeJHack",
    category: "misc"
  },
  {
    name: "Dortania 安装指南",
    description: "Dortania 维护的 OpenCore 安装文档，涵盖从配置到安装的完整黑苹果教程。",
    url: "https://dortania.github.io/",
    source: "Dortania",
    category: "misc"
  }
];

// 分类名称映射
const CATEGORY_NAMES = {
  audio: "声卡",
  network: "网卡 / Wi-Fi",
  gpu: "显卡",
  usb: "USB",
  input: "输入设备",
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
  input: "tag-input",
  storage: "tag-storage",
  boot: "tag-boot",
  misc: "tag-misc"
};
