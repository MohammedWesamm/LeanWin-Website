# LeanWin — landing page

The official landing page for **LeanWin**, a debloat tool for Windows 10 / 11, styled after Windows 10.

## Files

```text
~/Desktop/WinP/
├─ index.html                  Landing page (English, LTR)
├─ styles.css                  Windows 10 UI: window, taskbar, Start menu, Bloom wallpaper
├─ script.js                   Live clock, download feedback, copy buttons, Start menu, reveals
├─ assets/
│  ├─ favicon.ico              Project icon
│  └─ leanwin.png              LeanWin logo
└─ downloads/
   ├─ LeanWinSetup.exe         Installer (198 KB)
   └─ LeanWin.exe              Portable build (155 KB)
```

## Where it's hosted

```text
http://192.168.1.107
```

The files are served by nginx from `/var/www/html` (port 80).

## Redeploy

```bash
cd ~/Desktop/WinP
tar czf /tmp/WinP.tar.gz index.html styles.css script.js assets downloads
scp /tmp/WinP.tar.gz mohammed-wesam@192.168.1.107:/tmp/
ssh mohammed-wesam@192.168.1.107
sudo rm -rf /var/www/html/*
sudo tar xzf /tmp/WinP.tar.gz -C /var/www/html
sudo chown -R root:root /var/www/html
```

## Notes

- The green download button opens `LeanWinSetup.exe`; the link directly below it points to
  <https://github.com/BLEX-TECH/LeanWin>.
- SHA-256 of the installer: `686687bec0d99aac3d8682040dd77e6d145fd74c631ab99be4f2914c42ba3b82`.
- To serve a domain, point DNS (or a Cloudflare Tunnel) at `192.168.1.107:80`.
- Change the default password `0000` before exposing this server to the internet.
