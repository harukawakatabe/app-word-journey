# mainland 静态部署

当前正式地址：https://app-workjourney.shawlab.top/。

本项目直接由 Nginx 托管 `dist/`，不需要 Node 常驻进程，也不使用 GPT/ChatGPT Sites 发布。旧平台配置已经退出发布入口。

## 位置

- SSH 别名：`mainland`，使用已有公钥免密。
- 发布目录：`/var/www/app-workjourney/releases/<release>`。
- 当前版本：`/var/www/app-workjourney/current`，为指向发布目录的符号链接。
- Nginx：`/etc/nginx/sites-available/app-workjourney.conf`。
- HTTPS：现有 Certbot nginx 插件与 `certbot.timer` 自动续期。

## 更新

1. 在本地运行 `npm run check`、必要的浏览器检查和 `npm run build`。
2. 将 `dist/` 打包上传到 mainland 的 `/tmp/app-workjourney-<release>.tar.gz`。macOS 打包时使用 `COPYFILE_DISABLE=1 tar --no-xattrs -czf 压缩包路径 -C dist .`，避免带入 AppleDouble 元数据。
3. 将 `app-workjourney.nginx.conf` 上传到 `/tmp/app-workjourney-<release>-nginx.conf`。这个模板只用于首次建立站点；已经配置好的 HTTPS 配置不会被安装脚本覆盖。
4. 通过 SSH 标准输入执行 `install-mainland.sh`，参数依次是唯一 release 名、远端压缩包、远端 Nginx 模板路径。脚本拒绝覆盖已有 release 或非本项目配置，Nginx 校验失败时恢复旧路由。
5. 首次部署才需使用现有 Certbot 账户执行 `certbot --nginx --non-interactive --redirect -d app-workjourney.shawlab.top`。后续发布静态文件不重复签发证书。
6. 校验公开 HTTPS、HTTP 跳转、静态文件指纹和真实浏览器页面。更新根目录的 `docs/deployment.json`。

## 回退

保留的旧 release 可用于回退。先核对目标目录，再将 `current` 原子切回该 release。不要删除或改动其他站点目录与配置。

## 访问与数据

站点公开访问，不需要 GPT 登录。学习记录与收藏保存在当前浏览器的站点存储里；不同域名的存储独立，不自动覆盖或迁移旧域名记录。
