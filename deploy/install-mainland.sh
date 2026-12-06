#!/usr/bin/env bash
# 在 mainland 执行：仅管理本项目的静态发布目录和独立 Nginx 配置。
set -euo pipefail
release_name="${1:?release name required}"
archive_file="${2:?archive path required}"
config_file="${3:?nginx config path required}"
[[ "$release_name" =~ ^[a-zA-Z0-9_-]+$ ]] || exit 2
[[ "$archive_file" == /tmp/app-workjourney-* ]] || exit 2
[[ "$config_file" == /tmp/app-workjourney-* ]] || exit 2

site_base=/var/www/app-workjourney
site_conf=/etc/nginx/sites-available/app-workjourney.conf
site_enabled=/etc/nginx/sites-enabled/app-workjourney.conf
new_release="$site_base/releases/$release_name"

sudo -n test ! -e "$new_release" || { echo 'Release already exists; refusing overwrite.'; exit 1; }
if sudo -n test -e "$site_base/current" && ! sudo -n test -L "$site_base/current"; then
  echo 'Current release path is not a symlink; refusing overwrite.'; exit 1
fi
if sudo -n test -e "$site_conf" && ! sudo -n grep -q '^# Managed by word-journey;' "$site_conf"; then
  echo 'An unmanaged configuration exists; refusing overwrite.'; exit 1
fi
if sudo -n test -e "$site_enabled" && [[ "$(sudo -n readlink -f "$site_enabled")" != "$site_conf" ]]; then
  echo 'Enabled configuration points elsewhere; refusing overwrite.'; exit 1
fi

old_release="$(sudo -n readlink "$site_base/current" 2>/dev/null || true)"
sudo -n install -d -m 755 "$new_release"
sudo -n tar --no-same-owner -xzf "$archive_file" -C "$new_release"
sudo -n find "$new_release" -type d -exec chmod 755 {} +
sudo -n find "$new_release" -type f -exec chmod 644 {} +
sudo -n test -f "$new_release/index.html"
sudo -n test -f "$new_release/app.js"

created_config=0
created_enabled=0
if ! sudo -n test -e "$site_conf"; then
  sudo -n install -m 644 "$config_file" "$site_conf"
  created_config=1
fi
if ! sudo -n test -e "$site_enabled"; then
  sudo -n ln -s "$site_conf" "$site_enabled"
  created_enabled=1
fi
sudo -n ln -s "$new_release" "$site_base/current.next"
sudo -n mv -Tf "$site_base/current.next" "$site_base/current"

if ! sudo -n nginx -t; then
  if [[ -n "$old_release" ]]; then
    sudo -n ln -s "$old_release" "$site_base/current.rollback"
    sudo -n mv -Tf "$site_base/current.rollback" "$site_base/current"
  else
    sudo -n rm "$site_base/current"
  fi
  [[ "$created_enabled" == 0 ]] || sudo -n rm "$site_enabled"
  [[ "$created_config" == 0 ]] || sudo -n rm "$site_conf"
  echo 'Configuration validation failed; previous routing restored.'
  exit 1
fi
sudo -n systemctl reload nginx
curl -fsS --resolve app-workjourney.shawlab.top:80:127.0.0.1 http://app-workjourney.shawlab.top/ -o /dev/null
printf 'Installed release: %s\n' "$new_release"
