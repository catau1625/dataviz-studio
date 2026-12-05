#!/usr/bin/env bash
# ============================================================
# Configura dataviz.katanacreacionesweb.cl en el droplet de Katana
# Ejecutar como ROOT en la consola web de DigitalOcean:
#   bash /home/katana/setup_dataviz.sh
# Requisito previo: el registro DNS "dataviz" en Cloudflare debe
# apuntar a la IP de este droplet (143.198.173.51).
# ============================================================
set -euo pipefail

[ "$(id -u)" -eq 0 ] || { echo "Ejecuta como root"; exit 1; }

cat > /etc/nginx/sites-available/dataviz <<'NGINX'
server {
    listen 80;
    server_name dataviz.katanacreacionesweb.cl;

    root /home/katana/dataviz;
    index index.html;

    # Permite que katanacreacionesweb.cl muestre el demo en un iframe
    add_header Content-Security-Policy "frame-ancestors 'self' https://katanacreacionesweb.cl https://www.katanacreacionesweb.cl" always;

    location /assets/ {
        expires 30d;
        add_header Cache-Control "public, immutable";
        add_header Content-Security-Policy "frame-ancestors 'self' https://katanacreacionesweb.cl https://www.katanacreacionesweb.cl" always;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
NGINX

ln -sf /etc/nginx/sites-available/dataviz /etc/nginx/sites-enabled/dataviz
nginx -t
systemctl reload nginx
echo "[✓] Nginx configurado para dataviz.katanacreacionesweb.cl (HTTP)"

# SSL con Certbot (requiere DNS ya apuntando al droplet)
certbot --nginx -d dataviz.katanacreacionesweb.cl --redirect --non-interactive --agree-tos --register-unsafely-without-email \
  || certbot --nginx -d dataviz.katanacreacionesweb.cl --redirect
systemctl reload nginx
echo "[✓] SSL activo: https://dataviz.katanacreacionesweb.cl"
