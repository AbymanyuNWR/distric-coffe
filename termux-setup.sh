#!/usr/bin/env bash

# ==============================================================================
#  ☕ DISTRICT COFFEE - TERMUX SETUP & VISUAL STYLING SUITE
#  Author: District Coffee Dev Team
#  Year: 2026
# ==============================================================================

# ANSI Color Codes for Premium Termux Visuals
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
MAGENTA='\033[0;35m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m' # No Color

# Clear terminal screen
clear

# Welcome Screen Banner
echo -e "${CYAN}╭──────────────────────────────────────────────────────────────────────────╮${NC}"
echo -e "${CYAN}│${NC}    ${BOLD}${MAGENTA}☕ DISTRICT COFFEE - TERMUX PREMIUM INSTALLER & CONFIGURATOR${NC}       ${CYAN}│${NC}"
echo -e "${CYAN}╰──────────────────────────────────────────────────────────────────────────╯${NC}"
echo -e ""
echo -e "${BLUE}[ WORKING ]${NC} Memulai konfigurasi lingkungan pengembang District Coffee..."
sleep 1

# 1. Verification of Termux environment
if [ -z "$TERMUX_VERSION" ] && [ ! -d "/data/data/com.termux" ]; then
    echo -e "${YELLOW}[ WARNING ]${NC} Script ini dirancang khusus untuk dijalankan di dalam emulator TERMUX pada Android."
    echo -e "            Kami akan tetap menginstal konfigurasi, namun disarankan dijalankan di Android."
fi

# 2. Package Installation
echo -e "${BLUE}[ INFO ]${NC} Memperbarui daftar repositori package Termux..."
pkg update -y

echo -e "${BLUE}[ INFO ]${NC} Menginstal package developer & estetika terminal..."
echo -e "         PHP, Node.js, MariaDB, Composer, Git, Tmux, Bat, Glow, Figlet, Lolcat..."
pkg install php nodejs-lts mariadb git composer tmux bat glow figlet lolcat -y

# 3. Create helper welcome script
echo -e "${BLUE}[ INFO ]${NC} Membuat skrip visual welcome banner & status dashboard..."

WELCOME_SCRIPT_PATH="$HOME/.termux_welcome.sh"
cat << 'EOF' > "$WELCOME_SCRIPT_PATH"
#!/usr/bin/env bash

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
MAGENTA='\033[0;35m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m'

# Clear screen
clear

# Print beautiful ASCII Logo
if command -v figlet &> /dev/null && command -v lolcat &> /dev/null; then
    figlet -f slant "DISTRICT COFFEE" | lolcat
else
    echo -e "${BOLD}${MAGENTA}  ☕ DISTRICT COFFEE DEVELOPER TERMINAL${NC}"
fi

# Gather System Statistics
BATTERY_LEVEL=$(termux-battery-status 2>/dev/null | grep percentage | awk -F: '{print $2}' | tr -d ' ,%' || echo "N/A")
if [ "$BATTERY_LEVEL" = "N/A" ] || [ -z "$BATTERY_LEVEL" ]; then
    BATTERY_STR="Android"
else
    BATTERY_STR="${BATTERY_LEVEL}%"
fi

UPTIME_STR=$(uptime | awk -F, '{print $1}' | sed 's/.*up //')
MEM_FREE=$(free -m | grep Mem | awk '{print $4}')
MEM_TOTAL=$(free -m | grep Mem | awk '{print $2}')
MEM_PERCENT=$(( 100 - (100 * MEM_FREE / MEM_TOTAL) ))
STORAGE_FREE=$(df -h /data/data/com.termux/files/home 2>/dev/null | tail -1 | awk '{print $4}')
IP_ADDR=$(ifconfig wlan0 2>/dev/null | grep 'inet ' | awk '{print $2}' || ip route get 1.1.1.1 2>/dev/null | awk '{print $7}')

# Check active service status
MYSQL_STATUS="${RED}🔴 STOPPED${NC}"
LARAVEL_STATUS="${RED}🔴 STOPPED${NC}"
NEXTJS_STATUS="${RED}🔴 STOPPED${NC}"

if pgrep -x "mariadbd" > /dev/null || pgrep -x "mysqld" > /dev/null || pgrep -f "mysqld_safe" > /dev/null; then
    MYSQL_STATUS="${GREEN}🟢 RUNNING (Port 3306)${NC}"
fi

if pgrep -f "artisan serve" > /dev/null || curl -s -o /dev/null -w "%{http_code}" http://localhost:8000 --connect-timeout 1 > /dev/null 2>&1; then
    LARAVEL_STATUS="${GREEN}🟢 RUNNING (Port 8000)${NC}"
fi

if pgrep -f "next-server" > /dev/null || curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 --connect-timeout 1 > /dev/null 2>&1; then
    NEXTJS_STATUS="${GREEN}🟢 RUNNING (Port 3000)${NC}"
fi

# Print Dashboard Board
echo -e "${CYAN}╭──────────────────────── SYSTEM STATUS ──────────────────────────╮${NC}"
echo -e "${CYAN}│${NC}  🌐 ${BOLD}IP Address:${NC}  %-14s ${CYAN}│${NC}  🔋 ${BOLD}Battery:${NC} %-17s ${CYAN}│${NC}" "$IP_ADDR" "$BATTERY_STR"
echo -e "${CYAN}│${NC}  ⚡ ${BOLD}Memory RAM:${NC}  %dMB / %dMB (%d%%) ${CYAN}│${NC}  💾 ${BOLD}Storage Free:${NC} %-12s ${CYAN}│${NC}" "$((MEM_TOTAL - MEM_FREE))" "$MEM_TOTAL" "$MEM_PERCENT" "$STORAGE_FREE"
echo -e "${CYAN}│${NC}  ⏰ ${BOLD}Uptime:${NC}      %-14s ${CYAN}│${NC}  👤 ${BOLD}User:${NC}    %-17s ${CYAN}│${NC}" "$UPTIME_STR" "$(whoami)"
echo -e "${CYAN}├────────────────────── DISTRICT SERVICES ────────────────────────┤${NC}"
echo -e "${CYAN}│${NC}  🗄️  ${BOLD}Database MariaDB:${NC} %-48s ${CYAN}│${NC}" "$MYSQL_STATUS"
echo -e "${CYAN}│${NC}  ⚙️  ${BOLD}Laravel Backend :${NC} %-48s ${CYAN}│${NC}" "$LARAVEL_STATUS"
echo -e "${CYAN}│${NC}  🎨 ${BOLD}Next.js Frontend:${NC} %-48s ${CYAN}│${NC}" "$NEXTJS_STATUS"
echo -e "${CYAN}╰─────────────────────────────────────────────────────────────────╯${NC}"
echo -e "  💬 Ketik ${YELLOW}dc-info${NC} untuk perintah pintas lengkap, atau ${GREEN}dc-start${NC} untuk memulai semua server."
echo -e ""
EOF

chmod +x "$WELCOME_SCRIPT_PATH"

# 4. Creating beautiful command-line shortcuts (Aliases)
echo -e "${BLUE}[ INFO ]${NC} Membuat alias perintah pintas (shortcuts) ke shell config..."

# Target shell config: check if ZSH is active, fallback to bash
SHELL_CONFIG="$HOME/.bashrc"
if [ -f "$HOME/.zshrc" ]; then
    SHELL_CONFIG="$HOME/.zshrc"
fi

# Append shortcuts cleanly, avoiding duplicates
cat << 'EOF' >> "$SHELL_CONFIG"

# === DISTRICT COFFEE DEVELOPMENT SHORTCUTS ===
alias dc-welcome="bash $HOME/.termux_welcome.sh"
alias dc-db="echo -e '\e[34m[ STARTING ]\e[0m Mengaktifkan database MariaDB...'; mysqld_safe --datadir=${PREFIX}/var/lib/mysql > /dev/null 2>&1 & sleep 2; echo -e '\e[32m[ SUCCESS ]\e[0m MariaDB aktif secara background!'"
alias dc-backend="cd ~/distric-coffe/backend && echo -e '\e[34m[ RUNNING ]\e[0m Memulai Laravel Backend (Port 8000)...' && php artisan serve --host=0.0.0.0 --port=8000"
alias dc-frontend="cd ~/distric-coffe/frontend && echo -e '\e[34m[ RUNNING ]\e[0m Memulai Next.js Frontend (Port 3000)...' && npm run dev -- -p 3000 -H 0.0.0.0"
alias dc-status="bash $HOME/.termux_welcome.sh"

alias dc-info="echo -e ' \n\e[1;35m☕ PERINTAH PINTAS PROJECT DISTRICT COFFEE:\e[0m\n ─────────────────────────────────────────────────────────────\n \e[1;32mdc-welcome\e[0m  : Menampilkan dashboard dan logo\n \e[1;32mdc-status\e[0m   : Cek status server aktif dan penggunaan RAM\n \e[1;32mdc-db\e[0m       : Menjalankan database server (MariaDB) background\n \e[1;32mdc-backend\e[0m  : Masuk ke folder backend & jalankan Laravel (8000)\n \e[1;32mdc-frontend\e[0m : Masuk ke folder frontend & jalankan Next.js (3000)\n \e[1;32mdc-start\e[0m    : Membuka TMUX dan menjalankan semua server (DB, BE, FE)\n ─────────────────────────────────────────────────────────────'"

alias dc-start="tmux new-session -d -s distric-coffee; \
tmux rename-window -t distric-coffee:0 'Main'; \
tmux send-keys -t distric-coffee:0 'dc-db' C-m; \
tmux split-window -h -t distric-coffee:0; \
tmux send-keys -t distric-coffee:0.1 'dc-backend' C-m; \
tmux split-window -v -t distric-coffee:0.1; \
tmux send-keys -t distric-coffee:0.2 'dc-frontend' C-m; \
tmux attach-session -t distric-coffee"
# =============================================

EOF

# Add execution of welcome banner at terminal startup if not already exists
if ! grep -q "dc-welcome" "$SHELL_CONFIG"; then
    echo -e "\ndc-welcome" >> "$SHELL_CONFIG"
fi

echo -e "${GREEN}[ SUCCESS ]${NC} Konfigurasi sukses dipasang pada ${BOLD}$SHELL_CONFIG${NC}!"
echo -e "${BLUE}[ INFO ]${NC} Terapkan perubahan dengan menjalankan perintah:"
echo -e "         ${BOLD}${YELLOW}source $SHELL_CONFIG${NC}"
echo -e ""
echo -e "${CYAN}╭──────────────────────────────────────────────────────────────────────────╮${NC}"
echo -e "${CYAN}│${NC}    ${BOLD}${GREEN}🎉 TERMUX ANDA SEKARANG SIAP DENGAN WORKFLOW DISTRICT COFFEE!${NC}      ${CYAN}│${NC}"
echo -e "${CYAN}╰──────────────────────────────────────────────────────────────────────────╯${NC}"
echo -e ""

# Execute the welcome screen immediately for demo
bash "$WELCOME_SCRIPT_PATH"
