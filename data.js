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
  {
    name: "IntelMausi",
    description: "Intel 有线网卡驱动，支持 82578/82579、I217、I218、I219 全系（含 Cannon Point 的 I219-V13～V19），GPLv2，当前 1.0.x。注意不含 I210/I211/I225，这是最易混淆之处。",
    url: "https://github.com/acidanthera/IntelMausi",
    source: "acidanthera",
    category: "network"
  },
  {
    name: "IntelMausiEthernet (Mieze)",
    description: "IntelMausi 的维护分支，3.0.0 增加 AppleVTD 支持（Tahoe 必需）、TSOv4/v6 及 500/600 系 I219。VT-d 开启或新平台 I219 建议直接使用此分支。",
    url: "https://github.com/Mieze/IntelMausiEthernet",
    source: "Mieze",
    category: "network"
  },
  {
    name: "AppleIGB",
    description: "I210/I211/I350/82575/82576 的 igb 族驱动，采用 ayushere 维护分支（原作者仓库已归档、Tahoe 不兼容）。部分板子需加 e1000=0，X570/TRX40 曾有断流问题。",
    url: "https://github.com/ayushere/AppleIGB",
    source: "ayushere",
    category: "network"
  },
  {
    name: "AppleIGC",
    description: "I225-V/I226-V 的 2.5G 驱动，要求 macOS 10.15+。配置要点：boot-args 加 e1000=0、Kernel→Quirks→DisableIOMapper 设为 false、按系统版本设 MinKernel，改完 Reset NVRAM。Tahoe 下已知会随机内核崩溃（M_PKTHDR 断言失败），可用社区修复分支。",
    url: "https://github.com/SongXiaoXi/AppleIGC",
    source: "SongXiaoXi",
    category: "network"
  },
  {
    name: "AppleIntelI210Ethernet",
    description: "macOS 原生驱动，认 I210（pci8086,1533）与 I225LM（pci8086,15f2）。macOS 13 起被 DriverKit 的 DEXT 取代，老平台需沿用旧 kext；I226-V 或不满足 VT-d 的改用 AppleIGC。",
    url: "https://dortania.github.io/OpenCore-Install-Guide/ktext.html",
    source: "Dortania",
    category: "network"
  },
  {
    name: "IntelLucy",
    description: "X520/X540/X550/82598 的 10G 以太网驱动，支持 9000 字节巨帧、WoL、VLAN 硬件标记、TCP/UDP 校验和与 LRO，兼容 AppleVTD 且关闭 VT-d 也能工作，GPLv2。",
    url: "https://github.com/Mieze/IntelLucy",
    source: "Mieze",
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
  },

  // ===== 引导器 (Bootloaders) =====
  {
    name: "Clover",
    description: "老牌 UEFI 引导器，对 Legacy BIOS 机型仍有实用价值，通过 Clover Configurator 图形化配置。",
    url: "https://github.com/CloverHackyColor/CloverBootloader",
    source: "CloverHackyColor",
    category: "boot"
  },
  {
    name: "OCLP-Mod",
    description: "OpenCore Legacy Patcher 国内常用分支，额外集成 Intel 无线、AppleHDA 等补丁包，开箱即用。",
    url: "https://github.com/laobamac/OCLP-Mod",
    source: "laobamac",
    category: "boot"
  },
  {
    name: "OpCore Simplify",
    description: "读取硬件报告后自动生成整套 OpenCore EFI 配置，适合快速起盘、节省手动编写时间。",
    url: "https://github.com/lzhoang2801/OpCore-Simplify",
    source: "lzhoang2801",
    category: "boot"
  },

  // ===== 配置工具 (Config.plist Editors) =====
  {
    name: "ProperTree",
    description: "跨平台 plist 编辑器，带 OpenCore 快照功能，编辑 Kext 列表与启动参数最稳妥。",
    url: "https://github.com/corpnewt/ProperTree",
    source: "corpnewt",
    category: "config"
  },
  {
    name: "OCAT (OCAuxiliaryTools)",
    description: "图形化 OpenCore 配置工具，支持一键升级 OC 与 Kext、挂载 ESP，跨平台使用。",
    url: "https://github.com/ic005k/OCAuxiliaryTools",
    source: "ic005k",
    category: "config"
  },
  {
    name: "OpenCore Configurator",
    description: "图形化配置 OpenCore，注意 OCC 版本与 OC 版本错配可能写坏 config.plist；原作者站点已下线。",
    url: "https://mackie100.github.io/",
    source: "mackie100",
    category: "config"
  },
  {
    name: "PlistEdit Pro",
    description: "老牌商业 plist 编辑器，界面专业，适合精细编辑复杂配置文件。",
    url: "https://www.fatcatsoftware.com/plisteditpro/",
    source: "fatcatsoftware",
    category: "config"
  },
  {
    name: "ocvalidate",
    description: "OpenCore 官方配置校验工具，位于 OpenCorePkg 的 Utilities 目录，每次修改 config.plist 后必跑一遍。",
    url: "https://github.com/acidanthera/OpenCorePkg",
    source: "acidanthera",
    category: "config"
  },

  // ===== 硬件探测与调试 (Hardware Debug) =====
  {
    name: "Hackintool",
    description: "全能黑苹果工具，涵盖 PCI、核显缓冲帧、音频 layout、EDID、USB 定制、Kext 版本一览，必备。",
    url: "https://github.com/headkaze/Hackintool",
    source: "headkaze",
    category: "debug"
  },
  {
    name: "IORegistryExplorer",
    description: "查看 IOReg 树的必备工具，排查驱动与设备匹配问题全靠它，亦有第三方打包版。",
    url: "https://github.com/utopia-team/IORegistryExplorer",
    source: "utopia-team",
    category: "debug"
  },
  {
    name: "DarwinDumper",
    description: "一键 dump ACPI、EDID、ioreg、Kext 列表，整理求助信息时打包发送，原 black-dragon74 仓库已迁移至此。",
    url: "https://github.com/Duriorc/darwindumper",
    source: "Duriorc",
    category: "debug"
  },
  {
    name: "gfxutil",
    description: "查询设备路径（如 PciRoot(0x0)/Pci(0x2,0x0)），用于核显、声卡等设备路径配置。",
    url: "https://github.com/acidanthera/gfxutil",
    source: "acidanthera",
    category: "debug"
  },
  {
    name: "GenSMBIOS",
    description: "生成机型 SMBIOS 三码，用于 iServices、iMessage、FaceTime 相关配置，附带 macserial。",
    url: "https://github.com/corpnewt/GenSMBIOS",
    source: "corpnewt",
    category: "debug"
  },
  {
    name: "HWMonitorSMC2",
    description: "温度、风扇、电压监控工具，配合 VirtualSMC 使用，提供硬件传感器读取。",
    url: "https://github.com/CloverHackyColor/HWMonitorSMC2",
    source: "CloverHackyColor",
    category: "debug"
  },

  // ===== ACPI / SSDT (ACPI & SSDT) =====
  {
    name: "MaciASL",
    description: "DSDT/SSDT 编辑与编译工具，内置 iasl 编译器，黑苹果 ACPI 补丁主力工具。",
    url: "https://github.com/acidanthera/MaciASL",
    source: "acidanthera",
    category: "acpi"
  },
  {
    name: "acpica (iasl)",
    description: "ACPI 编译器命令行工具，用于脚本化编译与反编译 DSDT/SSDT，MaciASL 底层即调用它。",
    url: "https://github.com/acpica/acpica",
    source: "acpica",
    category: "acpi"
  },
  {
    name: "SSDTTime",
    description: "自动生成 SSDT-EC、SSDT-USBX、SSDT-PLUG、SSDT-AWAC、SSDT-RHUB 等常用 ACPI 补丁。",
    url: "https://github.com/corpnewt/SSDTTime",
    source: "corpnewt",
    category: "acpi"
  },
  {
    name: "Laptop-DSDT-Patch",
    description: "老笔记本 DSDT 补丁仓库，涵盖电池、亮度、USB 等修复，已停更但补丁仍可参考套用。",
    url: "https://github.com/RehabMan/Laptop-DSDT-Patch",
    source: "RehabMan",
    category: "acpi"
  },

  // ===== 显示与 HiDPI (Display & HiDPI) =====
  {
    name: "one-key-hidpi",
    description: "脚本化一键开启 macOS HiDPI，自动注入显示器 EDID 覆盖，低分屏获得清晰界面。",
    url: "https://github.com/xzhih/one-key-hidpi",
    source: "xzhih",
    category: "display"
  },
  {
    name: "BetterDisplay",
    description: "图形化 HiDPI、虚拟屏与 EDID 覆盖工具，支持外接显示器管理，比脚本方案更直观省事。",
    url: "https://github.com/waydabber/BetterDisplay",
    source: "waydabber",
    category: "display"
  },
  {
    name: "RDM",
    description: "老牌分辨率切换工具，可在菜单栏快速切换外接显示器分辨率与 HiDPI 模式。",
    url: "https://github.com/avibrazil/RDM",
    source: "avibrazil",
    category: "display"
  },
  {
    name: "patch-edid.rb",
    description: "Ruby 脚本，根据显示器参数生成 EDID 覆盖 plist，用于自定义显示配置。",
    url: "https://gist.github.com/ejdyksen/8302862",
    source: "ejdyksen",
    category: "display"
  },

  // ===== 安装介质与工具 (Installation & Tools) =====
  {
    name: "gibMacOS",
    description: "直接从 Apple 服务器拉取 macOS 安装包与恢复镜像，免去到处寻找 DMG 的麻烦。",
    url: "https://github.com/corpnewt/gibMacOS",
    source: "corpnewt",
    category: "install"
  },
  {
    name: "BalenaEtcher",
    description: "跨平台写盘工具，将镜像安全写入 U 盘或 SD 卡，界面简洁易用。",
    url: "https://etcher.balena.io/",
    source: "balena",
    category: "install"
  },
  {
    name: "Rufus",
    description: "Windows 写盘工具，制作 OC 引导盘需选择 FAT32 格式，也可用于制作安装盘。",
    url: "https://rufus.ie/",
    source: "rufus",
    category: "install"
  },
  {
    name: "MacKernelSDK",
    description: "编译黑苹果 Kext 时必需的头文件与 SDK，acidanthera 系列 Kext 编译依赖。",
    url: "https://github.com/acidanthera/MacKernelSDK",
    source: "acidanthera",
    category: "install"
  },

  // ===== 资料文档 (Documentation) =====
  {
    name: "Dortania OpenCore Install Guide",
    description: "目前最靠谱的完整 OpenCore 黑苹果安装教程，涵盖配置、安装到修复全流程，官方维护。",
    url: "https://dortania.github.io/OpenCore-Install-Guide/",
    source: "Dortania",
    category: "docs"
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
  boot: "引导器",
  config: "配置工具",
  debug: "硬件探测与调试",
  acpi: "ACPI / SSDT",
  display: "显示与 HiDPI",
  install: "安装介质与工具",
  docs: "资料文档",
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
  config: "tag-config",
  debug: "tag-debug",
  acpi: "tag-acpi",
  display: "tag-display",
  install: "tag-install",
  docs: "tag-docs",
  misc: "tag-misc"
};
