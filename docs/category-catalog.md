# 文档中心目录表

治理仓库的 [目录配置](../document-center/categories.json) 登记中英文完整目录、同级顺序、正文来源和展示条件。新增、移动、改名或调整展示范围时，由文档团队先确认，再修改这一份配置。节点 ID 用于定位和保留旧入口，调整显示名或位置时沿用原 ID。

<!-- metadata:start -->

目录核对日期 2026-11-30。当前表单使用兼容接入选项。

<!-- metadata:end -->

## 当前接入表单

业务仓库接入时，选择顶级栏目或直接子类，例如「操作系统 / Bianbu」。表单自动关联节点 ID。完整目录还包括更深的子目录和正文入口，接入表单只提供可承载来源的位置。

<!-- categories:start -->

| 目标分类 | 栏目 | 目录节点 ID |
| --- | --- | --- |
| 硬件 | 硬件 | `hardware` |
| 硬件 / 芯片 | 硬件 | `hardware/hardware-5dcfdf80b583fa3f` |
| 硬件 / 板卡与整机 | 硬件 | `hardware/hardware-7e1f3854607bec1f` |
| 硬件 / 支持与服务 | 硬件 | `hardware/hardware-dbbe5bbf851d8f07` |
| 操作系统 | 操作系统 | `os` |
| 操作系统 / Bianbu | 操作系统 | `os/os-27e42591c00b5520` |
| 操作系统 / OpenWrt | 操作系统 | `os/os-67f32b0ec33df526` |
| 操作系统 / Buildroot | 操作系统 | `os/os-f4b5b1e54b76e98d` |
| 操作系统 / OpenHarmony | 操作系统 | `os/os-8aa903fa0d71df65` |
| 操作系统 / 其他生态系统 | 操作系统 | `os/os-caddd22b1aaa7c4a` |
| 操作系统 / 镜像安装 | 操作系统 | `os/csv-717ffbdfa8cf697ff011` |
| AI软件栈 | AI软件栈 | `ai` |
| AI软件栈 / 应用软件栈 | AI软件栈 | `ai/csv-2dffc483229dd457db01` |
| AI软件栈 / 计算软件栈 | AI软件栈 | `ai/ai-be2aa334995df2f5` |
| AI软件栈 / 计算架构 | AI软件栈 | `ai/csv-868f64211636a2fd17d0` |
| 应用案例 | 应用案例 | `cases` |
| 应用案例 / Robot 应用 | 应用案例 | `cases/cases-0de8e427fbbfcf6f` |
| 应用案例 / Computer 应用 | 应用案例 | `cases/cases-bf554e640638f372` |
| 应用案例 / 教学与实践 | 应用案例 | `cases/cases-teaching-practice` |
| 常用工具 | 常用工具 | `tools` |
| 常用工具 / 进迭云 | 常用工具 | `tools/csv-92c9ce85db6851f65a96` |
| 常用工具 / 使用手册 | 常用工具 | `tools/tools-common-manuals` |
| 常用工具 / SpacemiT Studio | 常用工具 | `tools/tools-d90c6909d3eab047` |

<!-- categories:end -->

## 统一目录的接入位置

下面的选项从中文目录的前两级生成。发布后端仍校验旧栏目代码，当前表单使用兼容位置。试点验证新目录可用于接入、候选预览和发布后，再将目录配置中的 `registrationMode` 切到 `directory` 并重新生成表单。

<!-- directory-targets:start -->

| 目标分类 | 栏目 | 目录节点 ID |
| --- | --- | --- |
| 硬件 | 硬件 | `hardware` |
| 硬件 / 芯片 | 硬件 | `hardware/hardware-5dcfdf80b583fa3f` |
| 硬件 / 板卡与整机 | 硬件 | `hardware/hardware-7e1f3854607bec1f` |
| 硬件 / 支持与服务 | 硬件 | `hardware/hardware-dbbe5bbf851d8f07` |
| 操作系统 | 操作系统 | `os` |
| 操作系统 / Bianbu | 操作系统 | `os/os-27e42591c00b5520` |
| 操作系统 / Buildroot | 操作系统 | `os/os-f4b5b1e54b76e98d` |
| 操作系统 / OpenHarmony | 操作系统 | `os/os-8aa903fa0d71df65` |
| 操作系统 / OpenWrt | 操作系统 | `os/os-67f32b0ec33df526` |
| 操作系统 / 其他生态系统 | 操作系统 | `os/os-caddd22b1aaa7c4a` |
| 软件栈 | 软件栈 | `software-stack` |
| 软件栈 / 应用软件栈 | 软件栈 | `software-stack/csv-2dffc483229dd457db01` |
| 软件栈 / 计算软件栈 | 软件栈 | `software-stack/ai-be2aa334995df2f5` |
| 软件栈 / 计算架构 | 软件栈 | `software-stack/csv-868f64211636a2fd17d0` |
| 常用工具 | 常用工具 | `tools` |
| 常用工具 / 进迭云 | 常用工具 | `tools/csv-92c9ce85db6851f65a96` |
| 常用工具 / 使用手册 | 常用工具 | `tools/tools-common-manuals` |
| 常用工具 / SpacemiT Studio | 常用工具 | `tools/tools-d90c6909d3eab047` |
| 快速上手 | 快速上手 | `teaching` |
| 快速上手 / Bianbu 使用文档及案例集 | 快速上手 | `teaching/csv-751e87bc2fcbe2d1f2a2` |
| 快速上手 / AI 大模型开发文档及案例集 | 快速上手 | `teaching/cases-ai-model-practice` |
| 快速上手 / OpenHarmony 文档及案例集 | 快速上手 | `teaching/csv-010dfcfe9ecc795cbecb` |
| AI Computer 专题 | AI Computer 专题 | `ai-computer` |
| AI Computer 专题 / 基础 SDK | AI Computer 专题 | `ai-computer/functional-sdks` |
| AI Computer 专题 / Agent 应用 | AI Computer 专题 | `ai-computer/agent-applications` |
| AI Robot 专题 | AI Robot 专题 | `robot` |
| AI Robot 专题 / K3 | AI Robot 专题 | `robot/csv-3d76bc525f78b8e03e85` |
| AI Robot 专题 / K1 | AI Robot 专题 | `robot/csv-f4cd5b30a6b1d2c34bc1` |

<!-- directory-targets:end -->

## 完整目录

这里只展示目录配置中的标题与层级。当前需等待内容发布的入口带有展示条件。正文仓库和文件路径可在[目录配置](../document-center/categories.json)中按节点定位。按 GitHub 标题显示的入口在发布时读取所选版本的原文标题。

<!-- navigation:start -->

### 中文

<details>
<summary>开始</summary>

此入口直接打开栏目页。

</details>

<details>
<summary>硬件</summary>

- 芯片
  - K 系列 AI CPU 芯片
    - K1
      - 数据手册
      - 硬件设计资源与指南
        - 硬件设计指南
        - 硬件设计资源
        - 硬件 AVL
        - AVL 兼容性验证标准操作流程（SOP）
        - 硬件常见问题
      - SDK
        - 软件常见问题
    - K3
      - 数据手册
      - 硬件设计资源与指南
        - 硬件设计指南
        - 硬件设计 Buglist
        - 硬件 AVL
        - 硬件设计资源
        - 硬件方案 FAQ
      - SDK
  - P 系列电源芯片
    - P1
      - 数据手册
      - 硬件设计资源与指南
        - PCB 布局布线指南
    - P3
      - 数据手册
  - V 系列服务器芯片
    - V100
- 板卡与整机
  - K3 系列
    - K3 Pico-ITX
      - 用户使用指南
      - 硬件设计资源
    - K3 CoM260 Kit
      - 数据手册
      - 用户使用指南
      - 硬件设计资源
    - K3 Shelf 阵列服务器
    - Cluster Server RV2768
      - 快速指南
      - 技术白皮书
      - Redfish 接口说明
  - K1 系列
    - K1 MUSE Pi Pro
      - 用户使用指南
      - 硬件设计资源
    - K1 MUSE Book
      - 用户使用指南
      - 硬件设计资源
    - K1 MUSE Paper
      - 用户使用指南
      - 硬件设计资源
    - K1 MUSE Box
      - 用户使用指南
    - K1 RISC-V 实验箱
    - K1 MUSE Pi
      - 用户使用指南
      - 硬件设计资源
    - K1 RISC-V 集群服务器
    - K1 MUSE Card
      - 用户使用指南
      - 硬件设计资源
  - V100 系列
    - C2201
    - S5236
    - G5201
  - 生态板卡与设备（待有介绍或可读子项）
  - 硬件配件
    - TF 卡扩展调试子板使用说明
- 支持与服务
  - 售后服务
  - 客户项目服务

</details>

<details>
<summary>操作系统</summary>

- Bianbu
  - 简介
  - 镜像
  - 更新说明
    - Bianbu V2.2 更新说明
    - Bianbu V2.3 更新说明
    - Bianbu V4.0 更新说明(仅支持K3)
    - 历史版本
      - Bianbu V1.0 更新说明
      - Bianbu V2.0 更新说明
      - Bianbu V2.1 更新说明
      - Bianbu V3.0 更新说明
  - Bianbu 用户指南
    - GNOME
      - 联网
      - 软件包管理
      - 系统升级
    - LXQt
      - 简介
      - 首次启动与会话
      - 应用及软件管理
      - MUSE Pi
        - MUSE Pi Pro 拓展 I
          - MUSE Pi / MUSE Pi Pro 拓展 I/O 定义
      - 远程桌面操作指南
      - 常见问题解答
      - MIPI 相机使用及常见问题
  - 开发指南
    - 内核编译
    - Qt 使用指南
    - Javascript 使用指南
    - Python 使用指南
    - Docker 使用指南
    - 集成开发环境
    - Coredump
    - Perf 使用注意事项
    - AMD 显卡使用指南
    - read-only-rootfs-config 使用说明
    - 包托管服务
    - K3 NOR第二启动介质配置指南
    - RT-Linux 使用指南
    - ESOS 开发指南
  - 系统集成
    - Bianbu 1.0 ROOTFS 制作
    - Bianbu 2.0 ROOTFS 制作
    - Bianbu 2.1
      - Bianbu 2.1/2.2 ROOTFS 制作
    - Bianbu 3.0 ROOTFS 制作
    - 单应用 ROOTFS 制作
    - 固件制作
    - UEFI 固件与系统镜像制作指南
    - Bianbu 4.0 ROOTFS 制作
    - Bianbu 4.0 UEFI 镜像制作
    - ISO 镜像制作指南
  - 常见问题
- Buildroot
  - K1 Buildroot
    - 更新说明
      - 历史版本
        - Buildroot 1.0 更新说明
        - Buildroot 2.0 更新说明
        - Buildroot 2.1 更新说明
      - Buildroot 2.2 更新说明
    - 设备开发
      - 外设驱动
        - USB
          - USB 通用开发指南
          - USB Gadget 开发指南
          - USB 信号质量测试指南
        - WDT
        - Display
        - GPADC
        - DDR
        - Audio
        - SPI
        - QSPI
        - Clock
        - RTC
        - WIFI
        - PMIC
        - CAN
        - SDHC
        - UART
        - V2D
        - PINCTRL
        - CPUFREQ
        - I2C
        - EtherCAT
        - DMA
        - GMAC
        - CRYPTO
        - PWM
        - GPIO
        - Thermal
        - IR-RX
        - BT
        - PCIe
      - 设备管理
      - 方案管理
      - 启动
      - Standby
      - 产线测试工具
    - 相机开发
      - Camera 开发指南
      - ISP API 开发指南
      - ISP PQ 工具用户指南
    - 多媒体
      - 多媒体开发指南
        - 多媒体框架
        - MPP
        - VPU
        - JPU
        - CPP & ISP & MIPI-CSI
      - Gstreamer 用户使用指南
    - 图形编程
      - K1 平台 AMD 显卡适配指南
      - 图形驱动框架
      - 图形编程指南
      - OpenCL 编程指南
      - SpacemiT 屏幕调试文档
    - 系统排查
      - Linux 文件系统排查指南
      - Linux DMA-BUF 调试指南
      - Linux 内存调试指南
      - Linux 内存预留指南
    - 镜像
    - 源码
    - 常见问题
  - K3 Buildroot
    - 更新说明
      - Buildroot 1.0 更新说明
    - ESOS 开发
      - ESOS 驱动
        - I2C
        - SPI
        - PINCTRL
        - PWM
        - RUART
        - RTIMER
        - RPMsg
        - RGMAC
        - RCAN
        - DMA
        - GPIO
      - ESOS 开发指南
      - ESOS电源管理
      - ESOS 异构通讯
    - 设备开发
      - 外设驱动
        - USB
          - USB 通用开发指南
          - USB Gadget 开发指南
          - USB 信号质量测试指南
        - Reset
        - WDT
        - Display
        - DDR
        - Audio
        - SPI
        - Timer
        - Clock
        - QSPI
        - WIFI
        - PMIC
        - CAN
        - SDHC
        - UART
        - V2D
        - PINCTRL
        - CPUFREQ
        - I2C
        - DMA
        - EtherCAT
        - RTC
        - GMAC
        - PWM
        - GPIO
        - Thermal
        - UFS
        - IR-RX
        - BT
        - PCIe
      - 设备管理
      - 方案管理
      - 启动
      - 安全启动
      - Standby
      - HMP 异构多处理
      - 产线测试工具
      - 产线写号
    - 多媒体
      - 多媒体开发指南
        - 多媒体框架
        - MPP
        - VPU
        - MIPI-CSI
      - FFmpeg 用户使用指南
      - Gstreamer 用户使用指南
    - 图形编程
      - 图形驱动框架
      - 图形编程指南
      - OpenCL 编程指南
      - SpacemiT 屏幕调试文档
    - DPDK开发
      - K3 GMAC DPDK 用户使用指南
    - 系统排查
      - Linux 文件系统排查指南
      - Linux DMA-BUF 调试指南
      - Linux 内存调试指南
      - Linux 内存预留指南
    - 安全
      - secure\_storage.md
      - 安全方案架构白皮书
      - 安全特性支持矩阵
      - TEE 架构与集成指南
      - TEE 镜像构建与烧录说明
      - key\_management\_lifecycle.md
      - TA 开发指南
      - CA 开发指南
        - CA 开发指南 / TEE Client API 参考
      - TEE 示例集
      - debug\_guide.md
      - key\_provisioning.md
    - 镜像
    - 源码
    - 常见问题
  - 工具
- OpenHarmony
  - K1 OH5.0（即将废弃）
    - K1\_OH5.0下载编译烧录说明
    - K1\_OH5.0方案添加移植说明
    - K1\_OH5.0系统定制说明
    - K1\_OH5.0系统调试说明
    - K1\_OH5.0应用开发说明
    - K1\_OH5.0AI构建开发说明
    - K1\_OH5.0驱动开发说明
    - K1\_OH5.0方案OTA使用说明
    - K1\_OH5.0三方包移植说明
    - K1\_OH5.0工程测试应用使用说明
    - K1\_OH5.0 MIPI摄像头适配说明
  - K1 OH6.1
    - K1\_OH6.1\_LTS下载编译烧录说明
    - K1\_OH6.1方案添加移植说明
    - K1\_OH6.1系统定制说明
    - K1\_OH6.1系统调试说明
    - K1\_OH6.1 OTA使用说明
  - K3 OH6.1
    - K3\_OH6.1\_LTS下载编译烧录说明
    - K3\_OH6.1方案添加移植说明
    - K3\_OH6.1系统定制说明
    - K3\_OH6.1系统调试说明
    - K3\_OH6.1 OTA使用说明
  - 技术专题
    - AI应用专题
      - AI检测识别应用说明
      - AI聊天应用说明
      - RVV应用说明
      - TTS应用说明
      - ASR应用说明
      - OpenCV应用说明
      - VLM视觉问答应用说明
    - AI推理库专题
      - SpaceMIT K3 AI 推理库使用文档（llama.cpp C API
        - SpaceMIT K3 AI 推理库使用文档（llama.cpp C API / OpenHarmony 6.1 LTS）
      - K3 模型性能实测对比
    - 功耗优化专题
      - K1 OH平台功耗调试参考
    - 浏览器开发专题
      - 浏览器开发环境搭建
    - 多屏开发专题
      - 多屏（Multi-Screen）二次开发指南
    - Skill
- OpenWrt
  - 下载和编译
  - 设备管理
  - 方案管理
  - 支持的硬件设备
- 其他生态系统
  - Ubuntu
    - 1. Ubuntu烧录启动指南
  - openKylin
    - 1. openKylin烧录启动指南
  - openEuler
    - 1. openEuler烧录启动指南

</details>

<details>
<summary>软件栈</summary>

- 概述
- 应用软件栈
  - AI SDK
  - LLM SDK
  - Speech SDK
  - LangChain
  - Ollama
  - localAI
  - openwebUI
  - LlamaIndex
- 计算软件栈
  - AI 计算软件栈概述
  - AI 计算软件栈列表
    - SpacemiT-ONNXRuntime
    - ONNXRuntime EP 加速算子
    - ONNXRuntime EP FAQ
    - xslim
    - llama.cpp
    - vLLM
    - Triton
    - 快速入门指南
    - ModelZoo
  - 计算机视觉库
  - 其他数学库
- 计算架构
  - 设计理念
  - Matrix 扩展指令集
  - SpacemiT AI 矩阵扩展指令集

</details>

<details>
<summary>常用工具</summary>

- 进迭云
  - 进迭云平台使用指南
- 使用手册
  - 交叉编译工具链使用手册
  - 刷机工具使用手册
  - JTAG 调试工具使用手册
  - Trace 使用手册
- SpacemiT Studio
  - 产品概述
  - 快速入门
  - 用户指南
    - 开发工具
      - 烧录工具
      - 系统工具
      - 远程设备共享
    - 设备管理
    - 终端面板
    - 案例
    - 云上开发
    - 应用中心
    - SpacemiT AI 助手
    - 设置
  - 常见问题

</details>

<details>
<summary>快速上手</summary>

- Bianbu 使用文档及案例集
  - 1. K1 MUSE Pi Pro 教学资料
  - 2. ROS2 使用说明
  - 3. gpiozero 使用说明
  - 4. 外设模块参考说明
  - 5. SpacemiT AI SDK
  - 6. AI基础模块参考说明
  - 7. 综合应用案例目录
  - 8. 案例1—AI聊天机器人
  - 9. 案例2—人脸识别应用
  - 10. 案例3—语音控制电机
  - 11. 案例4—数字识别系统
  - 12. 案例5—IMU惯导模块使用
  - 13. 案例6—驱动开发和使用
  - 14. 案例7—基于EtherCAT控制电机
  - 15. 常见问题解答
- AI 大模型开发文档及案例集
  - 1. 基于 K1 AI CPU 大模型部署落地
  - 2. 进迭云平台使用指南
  - 3. 大模型部署指南
- OpenHarmony 文档及案例集
  - 简介

</details>

<details>
<summary>AI Computer 专题</summary>

- 基础 SDK
  - AI SDK
  - LLM SDK
  - Speech SDK
- Agent 应用
  - 应用综述
  - AI NAS
  - 知了(Zenow)
  - 与会(Yumeet)
  - File2MD
  - 见智(Seewise)
  - 点将(Agentforce)
  - Claude Code
  - OpenClaw
  - Hermes
  - DeepSeek Harness
  - 多路视频分析(YOLO Demo)
  - 多路语音识别(Multi-Stream ASR)
  - openwebUI
  - SpacemiT AI Lab

</details>

<details>
<summary>AI Robot 专题</summary>

- K3
  - 1. 平台概览
  - 2. 快速入门
    - 2.1 上电开机
    - 2.2 镜像烧录
    - 2.3 构建编译
    - 2.4 示例运行
  - 3. 参考方案
    - 3.1 桌面机器人 Reachy-mini
    - 3.2 轮式机器人 Linksee
    - 3.3 机械臂
      - 3.3.1 LeRobot 真机训练推理
      - 3.3.2 LeRobot 仿真训练推理
      - 3.3.3 LeRobot ONNX部署指南
      - 3.3.4 摇骰子游戏
    - 3.4 人型机器人 Humanoid
    - 3.5 智能视频分析 Rivision
    - 3.6 四足机器人 Unitree Go2
  - 4. AI与算法
    - 4.1 语音
      - 4.1.1 ASR
      - 4.1.2 TTS
      - 4.1.3 VAD
      - 4.1.4 声纹
    - 4.2 视觉
      - 4.2.1 目标检测
      - 4.2.2 实例分割
      - 4.2.3 人体姿态
      - 4.2.4 人脸检测
      - 4.2.5 手势识别
      - 4.2.6 图像分类
      - 4.2.7 表情与情绪识别
      - 4.2.8 行为识别
      - 4.2.9 多目标跟踪
      - 4.2.10 人脸识别
    - 4.3 强化学习
    - 4.4 LLM
    - 4.5 Agent
    - 4.6 VLM
    - 4.7 语音控制
  - 5. 机器人开发
    - 5.1 机器感知
      - 5.1.1 目标检测
      - 5.1.2 人脸检测
      - 5.1.3 人型检测
      - 5.1.4 人体姿态
      - 5.1.5 手势识别
      - 5.1.6 实例分割
      - 5.1.7 语义分割
      - 5.1.8 目标跟踪
      - 5.1.9 动作识别
    - 5.2 运动控制
      - 5.2.1 底盘控制
      - 5.2.2 云台控制
      - 5.2.3 夹爪控制
      - 5.2.4 机械臂控制
      - 5.2.5 机械臂组件控制
    - 5.3 定位导航
      - 5.3.1 cartographer
      - 5.3.2 slam\_toolbox
      - 5.3.3 rtabmap
      - 5.3.4 ORB-SLAM3
      - 5.3.5 SpacemiT VSLAM
    - 5.4 路径规划
      - 5.4 nav2
    - 5.5 媒体传输
      - 5.5.1 编码
      - 5.5.2 解码
    - 5.6 基础传感器
      - 5.6.2 IMU
      - 5.6.3 电机
      - 5.6.4 雷达
      - 5.6.5 按键
      - 5.6.6 电源
      - 5.6.7 LED
      - 5.6.8 IO
      - 5.6.9 WiFi
      - 5.6.11 NFC
      - 5.6.12 光感
  - 6. 系统与平台
    - 6.1 系统服务
      - 6.1.1 dma
      - 6.1.2 shm
      - 6.1.3 sys
    - 6.2 外设与驱动
      - 6.2.1 电机
      - 6.2.2 雷达
      - 6.2.3 IMU
      - 6.2.4 按键
      - 6.2.5 光感
      - 6.2.6 IO
      - 6.2.7 NFC
      - 6.2.8 WiFi
      - 6.2.9 LED
      - 6.2.10 5G
      - 6.2.11 pm
      - 6.2.12 gimbal
    - 6.3 多媒体
      - 6.3.1 mpp
      - 6.3.3 audio
      - 6.3.4 音频算法
    - 6.4 实时系统
      - 6.4.1 实时Linux
      - 6.4.2 实时RTOS
      - 6.4.3 异构通信
    - 6.5  高性能计算
      - 6.5.1 OpenCV RVV
      - 6.5.2 Eigen RVV
      - 6.5.3 OpenBLAS RVV
      - 6.5.4 OpenVML RVV
    - 6.6  ROS2
      - 6.6.1 ROS2 安装
      - 6.6.2 ROS2 相机传感器使用
  - 7. 版本说明
    - V20260330
    - V20260430
    - V20260530
- K1
  - 简介
  - 镜像
  - 1.快速开始
    - 1.1 硬件介绍
      - 1.1.1 MUSE Pi Pro介绍
    - 1.2 系统烧录
      - 1.2.1 MUSE Pi Pro系统烧录
    - 1.3 入门配置
    - 1.4 远程连接
    - 1.5 资源汇总
    - 1.6 支持的硬件清单
  - 2.ROS2\_LXQT 基础使用
    - 2.1 系统功能清单
    - 2.2 开发文档明细列表
    - 2.3 系统依赖安装
    - 2.4 Python使用
    - 2.5 C++使用
    - 2.6 Docker 资源指南
      - 2.6.1 Docker 环境设置
      - 2.6.2 Node-RED 使用指南
      - 2.6.3 JupyterLab 使用指南
      - 2.6.4 DemoZoo 容器使用指南
    - 2.7 开机自启
  - 3.基础应用开发
    - 3.1 图像采集与应用
      - 3.1.1 MIPI相机使用
      - 3.1.2 USB相机使用
      - 3.1.3 Python 使用 USB 相机
    - 3.2 语音采集与播放
      - 麦克风硬件调试说明
      - 扬声器硬件调试说明
      - 3.2.1 USB 麦克风使用说明
      - 3.2.2 环形麦克风使用说明
    - 3.3 引脚应用
      - 3.3.1 引脚定义说明
      - 3.3.2 GPIO 应用说明
      - 3.3.3 PWM 使用说明
      - 3.3.4 I2C 使用说明
      - 3.3.5 SPI 使用说明
    - 3.4 多媒体应用
      - 3.4.1 JDK 简介
      - 3.4.2 JDK JDK 示例参考
      - 3.4.3 JDK API 接口说明
    - 3.5 RVV优化库
      - 3.5.1 OpenCV RVV 使用
      - 3.5.2 Eigen RVV 使用
      - 3.5.3 OpenBLAS RVV 使用
      - 3.5.4 OpenVML RVV 使用
    - 3.6 SDK 集成
      - 3.6.1 深度相机
    - 3.7 图像处理加速
      - 3.7.1 OpenCL 图像预处理加速
    - 3.8 RealSense 深度相机使用
      - 3.8.1 Realsense D4xx 系列深度相机使用
      - 3.8.2 Realsense L515 深度相机使用
  - 4.模型开发指南
    - 4.1 Demo Zoo 介绍
    - 4.2 Python 推理示例
    - 4.3 C++ 推理示例
    - 4.4 YOLOv8 训练部署全流程
  - 5.AI 算法使用指南
    - 5.0 预备知识
    - 5.1.快速开始
      - 5.1.1 语音活动检测
      - 5.1.2 语音转文本
      - 5.1.3 大语音模型
      - 5.1.4 语音输入大模型输出
      - 5.1.5 文本转语音
      - 5.1.6 函数调用
      - 5.1.7 视觉语言模型
      - 5.1.8 开放词汇检测
    - 5.2 AI 框架集成
      - 5.2.1 Ultralytics 使用指南
  - 6. 机器人应用开发
    - 6.1 操作系统准备
      - 6.1.1 AI Robot安装
      - 6.1.2 ROS2安装
    - 6.2 ROS2 API 速查
      - 6.2.1 相机系统
        - USB 相机节点
        - ROS2 MIPI Camera 节点 API
      - 6.2.2 人机交互
        - 消息接口说明
        - 音频采集节点
        - VAD 节点
        - ASR 节点
      - 6.2.3 机器感知
      - 6.2.4 传感系统
        - 激光雷达使用
        - CMP10A IMU 使用
    - 6.3 视觉 DNN 算法库 (ROS2)
      - 6.3.1 目标检测
        - YOLO
      - 6.3.2 图像分类
        - mobilenetv2
      - 6.3.3 图像分割
        - UNet
    - 6.4 机器人应用模块 (ROS2)
      - 6.4.1 机器感知
        - 人体姿态检测
        - YOLO-World 物体检测
        - 小车人体跟随
        - OCR 光学字符识别
        - YOLOE 物体检测
      - 6.4.2 人机交互
        - 语音转文字（ASR）
        - 文字转语音（TTS）
        - LLM 模型聊天
        - 声源定位
      - 6.4.3 建图导航
        - SLAM 建图
        - navigation2导航
        - VSLAM（SVO 系列）
        - 动态跟随目标
        - 基于RTAB‐Map的VSLAM
      - 6.4.4 AI 机械臂
        - LeRobot 使用指南
      - 6.4.5 控制协议
        - 基于 Ethercat 控制电机
    - 6.5 机器人应用案例
      - 6.5.1 人机交互
        - 小车跟随及语音交互
        - 机械臂智慧零售
      - 6.5.2 环境感知
        - 小车建图导航
      - 6.5.3 大语言模型
        - AI聊天机器人
      - 6.5.4 轮趣科技ROS差速小车适配
        - 轮趣科技ROS差速小车适配
    - 6.6 机器人仿真开发
      - 6.6.1 Isaac Sim 仿真建图
      - 6.6.2 Isaac Sim 仿真导航
    - 6.7 ROS2 开发工具使用
      - 6.7.1 windows下的ros2-rviz2可视化
  - 7. 进阶开发
    - 7.2 perf + FlameGraph 使用教程
    - 7.1 模型量化开发
    - 7.3 Netdata 使用教程
  - FAQ
  - 附录

</details>

### English

<details>
<summary>Start</summary>

此入口直接打开栏目页。

</details>

<details>
<summary>Hardware</summary>

- Chips
  - K Series AI CPUs
    - K1 Brief
      - User Manual
        - Preface
        - 1. Overview
        - 2. Package
        - 3. Pinout
        - 4. Electrical Characteristics
        - 5. Boot Modes
        - 7. Interrupt Assignments
        - 6. Address Mapping
        - 8. CPU System
        - 9. Top System
        - 10. Memory & Storage
        - 11. Video & Graphics
        - 12. Display Subsystem
        - 13. Video Capture Subsystem
        - 14. RCPU Subsystem
        - 15. High-Speed Interface System
        - 16. Low-Speed Interface System
      - Datasheet
      - Hardware Design Resources and Guides
        - Hardware Design Guide
        - Hardware Design Resources
        - Hardware AVL
        - AVL Compatibility Verification SOP
        - Hardware FAQ
      - SDK Overview
        - Software FAQ
    - K3 Brief
      - User Manual
        - Preface
        - 1. Overview
        - 2. Package
        - 3. Pinout
        - 4. Electrical Characteristics
        - 5. Boot Modes
        - 6. Address Mapping
        - 7. Interrupt Assignments
        - 8. CPU Subsystem
        - 9. Memory & Storage
        - 10. Image Subsystem
        - 11. Video Subsystem
        - 12. Display Subsystem
        - 13. Audio Subsystem
        - 14. Connectivity Subsystem
          - 14.1 PCIe 3.0 (IOMMU)
          - 14.2 USB
          - 14.3 Ethernet GMAC
          - 14.4 CAN-FD Interface
          - 14.5 SPI Interface
          - 14.6 UART Interface
          - 14.7 I2C Bus Interface
          - 14.8 IR-RX Interface
          - 14.9 eSPI
        - 15. Security Subsystem
        - 16. System Peripherals
          - DMA
          - HDMA
          - Timer & Watchdog
          - T-Sensor
          - PWM
          - Mailbox
          - Spinlock
          - GPIO
          - Time-Out Monitor
          - Power Management & Lower Power Mode Control
          - JTAG
        - 17. Clock & Reset
      - Datasheet
      - Hardware Design Resources and Guides
        - Hardware Design Guide
        - Hardware Design Buglist
        - Hardware AVL
        - Hardware Design Resources
        - Hardware FAQ
      - SDK Overview
  - P Series Power ICs
    - P1 Brief
      - Datasheet
      - Hardware Design Resources and Guides
        - PCB Layout Guidelines
    - P3 Brief
      - Datasheet
  - V Series Server CPUs
    - Product Brief
- Boards and Systems
  - K3 Series
    - K3 Pico-ITX Brief
      - User Guide
      - Hardware Design Resources
    - K3 CoM260 Kit Brief
      - Datasheet
      - User Guide
      - Hardware Design Resources
    - K3 Shelf Array Server Brief
    - Cluster Server RV2768 Brief
      - Quick Guide
      - Technical White Paper
      - Redfish API Reference
  - K1 Series
    - K1 MUSE Pi Pro Brief
      - User Guide
      - Hardware Design Resources
    - K1 MUSE Book Brief
      - User Guide
      - Hardware Design Resources
    - K1 MUSE Paper Brief
      - User Guide
      - Hardware Design Resources
    - K1 MUSE Box Brief
      - User Guide
    - K1 Lab Kit Brief
    - K1 MUSE Pi Brief
      - User Guide
      - Hardware Design Resources
    - K1 MUSE Shelf Brief
    - K1 MUSE Card Brief
      - User Guide
      - Hardware Design Resources
  - V100 Series
    - V100 Computing Server C2201
    - V100 Storage Server S5236
    - V100 Intelligent Computing Server G5201
  - Documentation group（待有介绍或可读子项）
  - Hardware Accessories
    - TF Card Debug Expansion Board User Guide
- Support and Services
  - After-sales Service
  - partner project hub

</details>

<details>
<summary>Operating Systems</summary>

- Bianbu
  - Introduction
  - Images
  - Release Notes
    - Bianbu V2.2 Release Notes
    - Bianbu V2.3 Release Notes
    - Bianbu V4.0 Release Notes (K3 only)
    - Release History
      - Bianbu V1.0 Release Notes
      - Bianbu V2.0 Release Notes
      - Bianbu V2.1 Release Notes
      - Bianbu V3.0 Release Notes
  - Bianbu User Guide
    - GNOME
      - Network Connection
      - Package Management
      - System Upgrade
    - Introduction
      - Introduction
      - Initial Setup and Sessions
      - Application and Software Management
      - MUSE Pi
        - Documentation group
          - MUSE Pi / MUSE Pi Pro Expansion I/O Definitions
      - Remote Desktop Access Guide
      - FAQ
      - MIPI Camera Usage and FAQ
  - Development Guide
    - Kernel Compile
    - Qt User Guide
    - Javascript User Guide
    - Python User Guide
    - Docker User Guide
    - IDE
    - Coredump
    - Perf Usage Note
    - AMD Graphics Card Usage Guide
    - read-only-rootfs-config Usage Instructions
    - Package Hosting Service
    - K3 NOR Second Boot Device Configuration Guide
    - RT-Linux User Guide
    - ESOS Development Guide
  - System Integration
    - Bianbu 1.0 ROOTFS Creation
    - Bianbu 2.0 ROOTFS Creation
    - Bianbu 2.1
      - Bianbu 2.1/2.2 ROOTFS Creation
    - Bianbu 3.0 ROOTFS Creation
    - Single Application ROOTFS Creation
    - Image Creation Guide
    - UEFI Firmware and System Image Creation Guide
    - Bianbu 4.0 ROOTFS Creation
    - Bianbu 4.0 UEFI Image Creation
    - ISO Image Creation Guide
  - FAQ
- Buildroot
  - Introduction
    - Release Notes
      - Release History
        - Buildroot v1.0 Release Notes
        - Buildroot v2.0 Release Notes
        - Buildroot v2.1 Release Notes
      - Buildroot v2.2 Release Notes
    - Device Development
      - Peripheral Drivers
        - USB
          - USB General Developer Guide
          - USB Gadget Developer Guide
          - USB SQ Test Guide
        - WDT
        - Display
        - GPADC
        - DDR
        - Audio
        - SPI
        - QSPI
        - Clock
        - RTC
        - WIFI
        - PMIC
        - CAN
        - SDHC
        - UART
        - V2D
        - PINCTRL
        - CPUFREQ
        - I2C
        - EtherCAT
        - DMA
        - GMAC
        - CRYPTO
        - PWM
        - GPIO
        - Thermal
        - IR-RX
        - BT
        - PCIe
      - Device Management
      - Solution Management
      - Boot Development Guide
      - Standby
      - Product Line Tool
    - Camera Development
      - Camera Development Guide
      - ISP API Development Guide
      - ISP PQ Tools User Guide
    - Multimedia
      - Multimedia Development Guide
        - Multimedia Framework
        - MPP
        - VPU
        - JPU
        - CPP & ISP & MIPI-CSI
      - Gstreamer User Guide
    - Graphics Development
      - Adapting AMD Graphics Cards on the K1 Platform
      - Graphics Driver Framework
      - Graphics Programming Guide
      - OpenCL Programming Guide
      - SpacemiT Display Panel Driver Use Cases
    - Kernel Debug
      - Linux File System Troubleshooting Guide
      - Linux DMA-BUF Debugging Guide
      - Linux Memory Debug Guide
      - Linux Memory Reservation Guide
    - Images
    - Source Code
    - FAQ
  - Introduction
    - Release Notes
      - Buildroot 1.0 Release Notes
    - ESOS Development
      - ESOS Drivers
        - I2C
        - SPI
        - PINCTRL
        - PWM
        - RUART
        - RTIMER
        - RPMsg
        - RGMAC
        - RCAN
        - DMA
        - GPIO
      - ESOS Development Guides
      - ESOS Power Management
      - ESOS Heterogeneous Communication
    - Device Development
      - Peripheral Drivers
        - USB
          - USB General Developer Guide
          - USB Gadget Developer Guide
          - USB SQ Test Guide
        - Reset
        - WDT
        - Display
        - DDR
        - Audio
        - SPI
        - Timer
        - Clock
        - QSPI
        - WIFI
        - PMIC
        - CAN
        - SDHC
        - UART
        - V2D
        - PINCTRL
        - CPUFREQ
        - I2C
        - DMA
        - EtherCAT
        - RTC
        - GMAC
        - PWM
        - GPIO
        - Thermal
        - UFS
        - IR-RX
        - BT
        - PCIe
      - Device Management
      - Solution Management
      - Boot Development Guide
      - Secure Boot Development Guide
      - Standby
      - HMP (Heterogeneous Multi-Processing) User Guide
      - Product Line Tool
      - Production Programming Guide
    - Multimedia
      - Multimedia Developer Guide
        - Multimedia Framework
        - MPP
        - VPU
        - MIPI-CSI
      - FFmpeg Usage Guide
      - Gstreamer Usage Guide
    - Graphics Development
      - Graphics Driver Framework
      - Graphic Programming Guide
      - OpenCL Programming Guide
      - SpacemiT Panel Porting Guide
    - DPDK Development
      - K3 GMAC DPDK User Guide
    - Kernel Debug
      - Linux File System Troubleshooting Guide
      - Linux DMA-BUF Debugging Guide
      - Linux Memory Debugging Guide
      - Linux Memory Reservation Guide
    - Security
      - secure\_storage.md
      - white paper
      - support matrix
      - tee architecture
      - tee image
      - key\_management\_lifecycle.md
      - ta guide
      - Documentation group
        - ca guide
      - examples
      - debug\_guide.md
      - key\_provisioning.md
    - Images
    - Source Code
    - FAQ
  - Tools
- OpenHarmony
  - 1 K1 OH5.0 intro
    - 2 K1 OH5.0 build flash
    - 3 K1 OH5.0 porting
    - 4 K1 OH5.0 customization
    - 5 K1 OH5.0 debugging
    - 6 K1 OH5.0 app dev
    - 7 K1 OH5.0 ai build
    - 8 K1 OH5.0 driver dev
    - 9 K1 OH5.0 ota
    - 10 K1 OH5.0 third party
    - 11 K1 OH5.0 test apps
    - 12 K1 OH5.0 mipi sensor
  - K1 OH6.1
    - 3 K1 OH6.1 LTS build flash
    - 4 K1 OH6.1 porting
    - 5 K1 OH6.1 customization
    - 6 K1 OH6.1 debugging
    - 7 K1 OH6.1 ota
  - K3 OH6.1
    - 3 K3 OH6.1 LTS build flash
    - 4 K3 OH6.1 porting
    - 5 K3 OH6.1 customization
    - 6 K3 OH6.1 debugging
    - 7 K3 OH6.1 ota
  - Technical Topics
    - index（待对应语言正文发布）
      - 1 OH AI yolo（待有介绍或可读子项）
      - 2 OH AI llmchat（待有介绍或可读子项）
      - 3 OH AI rvvdemo（待有介绍或可读子项）
      - 4 OH AI ttsdemo（待有介绍或可读子项）
      - 5 OH AI asrdemo（待有介绍或可读子项）
      - 6 OH AI opencvdemo（待有介绍或可读子项）
      - 7 OH AI vlmdemo（待有介绍或可读子项）
    - index（待对应语言正文发布）
      - Documentation group（待有介绍或可读子项）
        - 1 OH6.1 ai inference lib（待有介绍或可读子项）
      - 2 OH6.1 modelzoo perf（待有介绍或可读子项）
    - index（待对应语言正文发布）
      - 1 K1 OH power debug（待有介绍或可读子项）
    - index（待对应语言正文发布）
      - 1 oh61 web（待有介绍或可读子项）
    - index（待对应语言正文发布）
      - 1 OH6.1 multiscreen dev（待有介绍或可读子项）
    - Skill
- OpenWrt
  - Download and Build
  - Device Management
  - Solution Management
  - Support Devices
- Other Operating Systems
  - Ubuntu
    - 1 ubuntu flashing
  - openKylin
    - 1 openkylin flashing
  - openEuler
    - 1 openeuler flashing

</details>

<details>
<summary>Software Stack</summary>

- Overview
- Application Software Stack
  - AI SDK
  - LLM SDK
  - Speech SDK
  - LangChain
  - Ollama
  - LocalAI
  - OpenWebUI
  - LlamaIndex
- Compute Software Stack
  - AI Compute Software Stack Overview
  - AI Compute Software Stack List
    - SpacemiT-ONNXRuntime
    - ONNX Runtime EP Accelerated Operators
    - ONNXRuntime EP FAQ
    - xslim
    - llama.cpp
    - vLLM
    - Triton
    - Quick Start Guide
    - ModelZoo
  - Computer Vision Libraries
  - Other Mathematical Libraries
- Compute Architecture
  - Design Philosophy
  - Matrix Extension Instruction Set
  - SpacemiT AI Matrix Extension Instruction Set

</details>

<details>
<summary>Tools</summary>

- Bianbu Cloud
  - SpacemiT Cloud User Guide
- User Manuals
  - Cross-Compilation Toolchain User Guide
  - Flashing Tool User Manual
  - JTAG Debugging Tool User Guide
  - Trace User Guide
- SpacemiT Studio
  - Overview
  - Quick Start
  - User Guide
    - Development Tools
      - Flash Tools
      - System Tools
      - Remote Device Sharing
    - Device Management
    - Terminal
    - Development Cases
    - Cloud Development
    - App Center
    - SpacemiT AI Assistant
    - Settings
  - FAQ

</details>

<details>
<summary>Get Started（待至少一个下级文档发布）</summary>

- Bianbu Guides and Examples（待对应语言正文发布）
  - 1. K1 MUSE Pi Pro 教学资料（待对应语言正文发布）
  - 2. ROS2 使用说明（待对应语言正文发布）
  - 3. gpiozero 使用说明（待对应语言正文发布）
  - 4. 外设模块参考说明（待对应语言正文发布）
  - 5. SpacemiT AI SDK（待对应语言正文发布）
  - 6. AI基础模块参考说明（待对应语言正文发布）
  - 7. 综合应用案例目录（待对应语言正文发布）
  - 8. 案例1—AI聊天机器人（待对应语言正文发布）
  - 9. 案例2—人脸识别应用（待对应语言正文发布）
  - 10. 案例3—语音控制电机（待对应语言正文发布）
  - 11. 案例4—数字识别系统（待对应语言正文发布）
  - 12. 案例5—IMU惯导模块使用（待对应语言正文发布）
  - 13. 案例6—驱动开发和使用（待对应语言正文发布）
  - 14. 案例7—基于EtherCAT控制电机（待对应语言正文发布）
  - 15. 常见问题解答（待对应语言正文发布）
- Large Language Model Development Guides and Examples（待对应语言正文发布）
  - 1. 基于 K1 AI CPU 大模型部署落地（待对应语言正文发布）
  - 2. 进迭云平台使用指南（待对应语言正文发布）
  - 3. 大模型部署指南（待对应语言正文发布）
- OpenHarmony Guides and Examples（待对应语言正文发布）
  - 简介（待对应语言正文发布）

</details>

<details>
<summary>AI Computer</summary>

- Functional SDKs
  - AI SDK
  - LLM SDK
  - Speech SDK
- Agent Applications
  - Application Overview
  - AI NAS
  - Zenow
  - Yumeet
  - File2MD
  - Seewise
  - Agentforce
  - Claude Code
  - OpenClaw
  - Hermes
  - DeepSeek Harness
  - Multi-Stream Video Analysis (YOLO Demo)
  - Multi-Stream ASR
  - OpenWebUI
  - SpacemiT AI Lab

</details>

<details>
<summary>AI Robot</summary>

- K3
  - 1. Platform Overview
  - 2. Quick Start
    - 2.1 Power-On and Boot
    - 2.2 Flashing
    - 2.3 Building and Compilation
    - 2.4 Running Examples
  - 3. Reference Solutions
    - 3.1 Reachy Mini Desktop Robot
    - 3.2 Linksee Wheeled Robot
    - 3.3 Robotic Arm
      - 3.3.1 LeRobot Real-World Training and Inference
      - 3.3.2 LeRobot Simulation Training and Inference
      - 3.3.3 LeRobot ONNX Deployment Guide
      - 3.3.4 Dice Game
    - 3.4 Humanoid Robot
    - 3.5 RiVision - Edge AI Video Analytics
    - 3.6 Unitree Go2 Quadruped Robot
  - 4. AI and Algorithms
    - 4.1 Speech
      - 4.1.1 ASR
      - 4.1.2 TTS
      - 4.1.3 VAD
      - 4.1.4 Voiceprint
    - 4.2 Vision
      - 4.2.1 Object Detection
      - 4.2.2 Instance Segmentation
      - 4.2.3 Human Pose Estimation
      - 4.2.4 Face Detection
      - 4.2.5 Gesture Recognition
      - 4.2.6 Image Classification
      - 4.2.7 Facial Expression and Emotion Recognition
      - 4.2.8 Action Recognition
      - 4.2.9 Multi-Object Tracking
      - 4.2.10 Face Recognition
    - 4.3 Reinforcement Learning
    - 4.4 LLM
    - 4.5 Agent
    - 4.6 VLM
    - 4.7 Voice Control
  - 5. Robot Development
    - 5.1 Machine Perception
      - 5.1.1 Object Detection
      - 5.1.2 Face Detection
      - 5.1.3 Person Detection
      - 5.1.4 Body Pose Estimation
      - 5.1.5 Gesture Recognition
      - 5.1.6 Instance Segmentation
      - 5.1.7 Semantic Segmentation
      - 5.1.8 Object Tracking
      - 5.1.9 Action Recognition
    - 5.2 Motion Control
      - 5.2.1 Chassis Control
      - 5.2.2 Gimbal Control
      - 5.2.3 Gripper Control
      - 5.2.4 Robot Arm Control
      - 5.2.5 Robotic Arm Component Control
    - 5.3 Localization and Navigation
      - 5.3.1 Cartographer
      - 5.3.2 slam\_toolbox
      - 5.3.3 rtabmap
      - 5.3.4 ORB-SLAM3
      - 5.3.5 SpacemiT VSLAM
    - 5.4 Path Planning
      - 5.4 nav2
    - 5.5 Media Transmission
      - 5.5.1 Encoding
      - 5.5.2 Decoding
    - 5.6 Basic Sensors
      - 5.6.2 IMU
      - 5.6.3 Motor
      - 5.6.4 Lidar
      - 5.6.5 Button
      - 5.6.6 Power
      - 5.6.7 LED
      - 5.6.8 IO
      - 5.6.9 WiFi
      - 5.6.11 NFC
      - 5.6.12 Light Sensor
  - 6. System and Platform
    - 6.1 System Services
      - 6.1.1 dma
      - 6.1.2 shm
      - 6.1.3 sys
    - 6.2 Peripherals and Drivers
      - 6.2.1 Motor
      - 6.2.2 Lidar
      - 6.2.3 IMU
      - 6.2.4 Key
      - 6.2.5 Light Sensor
      - 6.2.6 IO
      - 6.2.7 NFC
      - 6.2.8 WiFi
      - 6.2.9 LED
      - 6.2.10 5G
      - 6.2.11 PM
      - 6.2.12 Gimbal
    - 6.3 Multimedia
      - 6.3.1 MPP
      - Multimedia audio
      - 6.3.4 Audio Algorithm
    - 6.4 Real-Time System
      - 6.4.1 Real-Time Linux
      - 6.4.2 Real-Time RTOS
      - 6.4.3 Heterogeneous Communication
    - 6.5 High-Performance Computing Library
      - 6.5.1 OpenCV RVV
      - 6.5.2 Eigen RVV
      - 6.5.3 OpenBLAS RVV
      - 6.5.4 OpenVML RVV
    - 6.6 ROS2
      - 6.6.1 ROS2 Installation
      - 6.6.2 ROS2 Camera Sensor Usage
  - 7. Release Notes
    - V20260330
    - V20260430
    - V20260530
- K1
  - Introduction
  - Images
  - 1. Quick Start
    - 1.1 Hardware Overview
      - 1.1.1 MUSE Pi Pro
    - 1.2 System Flashing
      - 1.2.1 MUSE Pi Pro Firmware Flashing
    - 1.3 Environment Setup
    - 1.4 Remote Access
    - 1.5 Resources Summary
    - 1.6 Supported Hardware List
  - 2. ROS2\_LXQT Basic Usage
    - 2.1 System Feature Overview
    - 2.2 Development Documentation Index
    - 2.3 System Dependency Installation
    - 2.4 Python Usage
    - 2.5 C++ Usage
    - 2.6 Docker Usage
      - 2.6.1 Docker Environment Setup
      - 2.6.2 Node-RED Usage Guide
      - 2.6.3 JupyterLab Usage Guide
      - 2.6.4 DemoZoo Container Usage Guide
    - 2.7 Automatic Startup on Boot
  - 3. Basic Application Development
    - 3.1 Image Capture and Applications
      - 3.1.1 MIPI camera usage
      - 3.1.2 USB camera usage
      - 3.1.3 Using a USB Camera with Python
    - 3.2 Audio Capture and Applications
      - Microphone Hardware Setup and Debugging
      - Speaker Hardware Setup and Debugging
      - Audio Capture with USB Microphone
      - Array Microphone Usage Guide
    - 3.3 Pin Applications
      - 3.3.1 Pin Definition Description
      - 3.3.2 GPIO Usage Instructions
      - 3.3.3 PWM Usage Instructions
      - 3.3.4 I2C Usage Instructions
      - 3.3.5 SPI Usage Instructions
    - 3.4 Multimedia Applications
      - 3.4.1 JDK Introduction
      - 3.4.2 JDK Reference Examples
      - 3.4.3 JDK API Guide (with Python Bindings)
    - 3.5 High-Performance Computing Library Usage
      - 3.5.1 OpenCV Usage on RVV
      - 3.5.2 Eigen Usage on RVV
      - 3.5.3  OpenBLAS RVV Usage
      - 3.5.4 OpenVML RVV Usage
    - 3.6 SDK SDK Integration
      - 3.6.1 Depth Camera Usage Guide
    - 3.7 Image Processing Acceleration
      - 3.7.1 OpenCL Image Preprocessing Acceleration
    - 3.8 RealSense Depth Camera Usage
      - 3.8.1 RealSense D4xx Series Depth Camera
      - 3.8.2 RealSense L515 Depth Camera
  - 4. Model Development Guide
    - 4.1 Demo Zoo Overview
    - 4.2 Python Inference Example
    - 4.3 C++ Inference Example
    - 4.4 YOLOv8 Training and Deployment Pipeline
  - 5. AI Algorithm Usage Guide
    - 5.0 Preliminary Knowledge
    - 5.1 Quick Start
      - 5.1.1 Voice Activity Detection (VAD)
      - 5.1.2 Speech to Text (ASR)
      - 5.1.3 Large Language Models (LLM)
      - 5.1.4 Speech Input LLM Output
      - 5.1.5 Text to Speech (TTS)
      - 5.1.6 Function Calling
      - 5.1.7 Vision Language Model (VLM)
      - 5.1.8 LLMDet
    - 5.2 AI Framwork Support
      - 5.2.1 Ultralytics Usage Guide
  - 6. Robot Application Development
    - 6.1 OS Preparation
      - 6.1.1 Bianbu Robot Installation
      - 6.1.2 ROS2 Installation
    - 6.2 ROS2 API
      - 6.2.1 Camera System
        - USB Camera Node
        - ROS2 MIPI Camera Node API
      - 6.2.2 Human-Robot Interaction
        - Message Interface Specifications
        - Audio Capture Node
        - VAD Node
        - ASR Node
      - 6.2.3 Robot Perception
      - 6.2.4 Sensor System
        - Lidar Usage
        - CMP10A IMU usage
    - 6.3 Visual DNN Library
      - 6.3.1 Object Detection
        - YOLO
      - 6.3.2 Image Classification
        - mobilenetv2
      - 6.3.3 Image Segmentation
        - UNet
    - 6.4 Robot Algorithm Library
      - 6.4.1 Robot Perception
        - Human Pose Detection
        - YOLO-World Object Detection
        - Mobile Robot Human Following
        - OCR (Optical Character Recognition)
        - YOLOE Object Detection
      - 6.4.2 Human-Robot Interaction
        - Automatic Speech Recognition (ASR)
        - Text-to-Speech (TTS)
        - LLM Chat Module
        - Sound Localization
      - 6.4.3 Map Building and Navigation
        - SLAM
        - Navigation2
        - VSLAM (SVO Series)
        - Dynamic Object Following
        - VSLAM Based on RTAB-Map
      - 6.4.4 AI Robotic Arm
        - LeRobot User Guide
      - 6.4.5 Control Protocols
        - Control Motor Based on EtherCAT
    - 6.5 Robot Application Cases
      - Human-Robot Interaction
        - Human-Following AGV
        - Smart Retail with Robotic Arm
      - Environmental Perception
        - AGV Mapping and Navigation
      - Large Languange Model
        - AI Chatbot
      - Wheeltec ROS Differential Drive Robot Adaptation
        - Wheeltec ROS Differential Drive Robot Adaptation
    - 6.6 Robot Simulation Development
      - 6.6.1 Isaac Sim Simulation Mapping
      - 6.6.2 Isaac Sim Simulation Navigation
    - 6.7 ROS2 Common ROS2 Functions Guide
      - 6.7.1 ROS 2 RViz2 Visualization on Windows
  - 7. Advanced Development
    - 7.2 perf + FlameGraph Tutorial
    - 7.1 Model Quantization Development
    - 7.3 Netdata Tutorial
  - FAQ
  - Appendix

</details>

<!-- navigation:end -->

## 维护流程

1. 通过[文档反馈与治理调整](https://github.com/leiw5173/docs_center/issues/new?template=document-feedback.yml)提交分类申请，写清父目录、名称、内容范围、来源仓库和负责人。
2. 审核后在治理仓库的 PR 修改 `document-center/categories.json`。正文继续由对应仓库维护。治理仓库自有的栏目概述放在对应语言目录下。
3. 运行 `npm run sync:categories` 生成接入表单、本页和治理仓库的中英文概述索引，再运行 `npm test` 校验结构、生成结果和现有接入流程。使用 `npm run --silent sync:categories -- --directory-form` 可查看切换后的表单。
4. 正式预览按候选 PR 的完整提交 SHA 从 GitHub 读取 `document-center/categories.json`。启用统一目录后，目录门禁逐项对比预览的节点 ID、父级、排序、标题、正文来源、语言规则和旧入口映射。目录读取失败或比对有差异时，预览检查失败。
