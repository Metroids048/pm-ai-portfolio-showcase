# 孙伟棚的 AI 产品作品集

[浏览作品集](https://metroids048.github.io/pm-ai-portfolio-showcase/) · [项目案例](https://metroids048.github.io/pm-ai-portfolio-showcase/methodology.html) · [在线体验校园导览](https://metroids048.github.io/panorama-tour-examples/agrilab.html)

网站讲项目背景、产品取舍和落地过程。下面按任务列出公开的实现与示例。想快速体验，可以先打开校园导览，沿着站点从白色岗亭走到实验室，再看生成器如何组织照片和路线。

## 公开项目

### 企业平台与办公

| 项目 | 适合从哪里开始 |
| --- | --- |
| [智能体平台原型](https://github.com/Metroids048/Agent-Platform) | 本地打开开发、运营和用户界面，跟随一个智能体走完提交流程 |
| [公文起草与修订](https://github.com/Metroids048/gongwen-materials-agent) | 用虚构单位的通知和附件试写 Word，再按意见修订 |
| [软著申请材料](https://github.com/Metroids048/softcert-writing-agent) | 在 macOS 工作台核对软件版本和缺项，查看交存件与审阅包 |
| [手机办公助手](https://github.com/Metroids048/mobile-office-assistant) | 先用 H5 试文件处理，再按需配置微信小程序和云函数 |

### 空间与视觉交互

| 项目 | 适合从哪里开始 |
| --- | --- |
| [实景全景导览](https://github.com/Metroids048/panorama-tour-agent) · [示例站](https://github.com/Metroids048/panorama-tour-examples) | 从同一位置拍摄的照片开始，建立站点并设置往返方向 |
| [艺术二维码设计](https://github.com/Metroids048/2d-art-qr-agent) | 用一张插画和网址在本机选稿、验证读码、导出打样文件 |
| [立体二维码组件](https://github.com/Metroids048/3d-website-qr-agent) | 运行网页组件，拖动浮雕，观察方柱顶面怎样拼成二维码 |
| [Live2D 虚拟主播](https://github.com/Metroids048/live2d-streamer-agent) | 检查分层 PSD 与工具依赖，再试绑定和动作预览 |

### 内容研究与视频制作

| 项目 | 适合从哪里开始 |
| --- | --- |
| [创作者内容分析](https://github.com/Metroids048/creator-research-agent) | 用已有材料生成报告，对照原作品核实判断 |
| [视频制作工作室](https://github.com/Metroids048/creator-video-studio) | 用纸墨地形样例了解分镜和可编辑工程 |
| [电商视频创作工作台](https://github.com/Metroids048/hyperframe) | 启动本地工作台，预览成片、查看时间轴和工程 |
| [电商视频批量修整](https://github.com/Metroids048/ecommerce-video-batch-agent) | 在浏览器中对照原片、修改意见和候选版本 |

## 本地预览作品集

在仓库根目录运行以下命令，然后打开 [本地首页](http://127.0.0.1:8000/)。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

[首页](index.html) · [项目页面](projects/) · [案例页](methodology.html) · [个人介绍](about.html) · [页面脚本](js/) · [样式](css/)
