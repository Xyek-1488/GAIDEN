window.TASK3_DATA = [
  {
    "id": "t3_p1",
    "title": "Пункт 1. Импорт пользователей в домен au-team.irpo из users.csv",
    "device": "BR-SRV / HQ-CLI",
    "commands": [
      {
        "task": "[BR-SRV] Переход в режим суперпользователя root",
        "cmd": "sudo -i"
      },
      {
        "task": "[BR-SRV] Создание рабочего каталога для импорта и переход в него",
        "cmd": "mkdir -p /opt/import && cd /opt/import"
      },
      {
        "task": "[BR-SRV] Создать файл nano /opt/import/users.csv и вписать список пользователей с паролями и атрибутами",
        "cmd": "username;password;surname;givenname;department\nivanov;P@ssw0rd1;Ivanov;Ivan;IT\npetrov;P@ssw0rd1;Petrov;Petr;HR\nsidorov;P@ssw0rd1;Sidorov;Sidor;Sales"
      },
      {
        "task": "[BR-SRV] Создать скрипт импорта nano /opt/import/import.sh (чтение CSV построчно со второй строки и создание учётных записей в Samba DC)",
        "cmd": "#!/bin/bash\ntail -n +2 /opt/import/users.csv | while IFS=';' read -r user pass surname givenname dept; do\n  samba-tool user create \"$user\" \"$pass\" --surname=\"$surname\" --given-name=\"$givenname\" --department=\"$dept\"\ndone"
      },
      {
        "task": "[BR-SRV] Выдача прав на выполнение скрипта",
        "cmd": "chmod +x /opt/import/import.sh"
      },
      {
        "task": "[BR-SRV] Запуск массового импорта пользователей в домен",
        "cmd": "./import.sh"
      },
      {
        "task": "[BR-SRV] Проверка появления импортированных пользователей в базе домена",
        "cmd": "samba-tool user list"
      },
      {
        "task": "[BR-SRV] Выход из рабочего каталога в домашнюю папку root",
        "cmd": "cd ~"
      },
      {
        "task": "[HQ-CLI] Переход в режим суперпользователя",
        "cmd": "sudo -i"
      },
      {
        "task": "[HQ-CLI] Перезапуск службы winbind для обновления списка пользователей из домена",
        "cmd": "systemctl restart winbind"
      },
      {
        "task": "[HQ-CLI] Проверка отображения новых пользователей и получения их доменных UID",
        "cmd": "wbinfo -u && id ivanov"
      },
      {
        "task": "[HQ-CLI] Тестовый вход в систему под импортированным пользователем (для возврата в root ввести exit)",
        "cmd": "su - ivanov"
      }
    ]
  },
  {
    "id": "t3_p2",
    "title": "Пункт 2. Локальное резервное копирование конфигураций (Бэкапы)",
    "device": "HQ-SRV / BR-SRV",
    "commands": [
      {
        "task": "[HQ-SRV] Переход в root и создание каталога для хранения локальных резервных копий",
        "cmd": "sudo -i && mkdir -p /backup"
      },
      {
        "task": "[HQ-SRV] Создать скрипт nano /usr/local/bin/backup.sh (архивирование конфигов DNS, Nginx, SSH, RAID, NFS, Chrony, портала Moodle и удаление архивов старше 7 дней)",
        "cmd": "#!/bin/bash\nDATE=$(date +%Y-%m-%d_%H-%M)\ntar -czf /backup/hq-srv_backup_${DATE}.tar.gz /etc/bind /etc/nginx /etc/ssh /etc/fstab /etc/mdadm /etc/exports /etc/chrony /var/www/moodle 2>/dev/null\nfind /backup -type f -name \"*.tar.gz\" -mtime +7 -delete"
      },
      {
        "task": "[HQ-SRV] Выдача прав на выполнение скрипта",
        "cmd": "chmod +x /usr/local/bin/backup.sh"
      },
      {
        "task": "[HQ-SRV] Тестовый запуск резервного копирования и проверка созданного архива",
        "cmd": "/usr/local/bin/backup.sh && ls -lh /backup"
      },
      {
        "task": "[HQ-SRV] Добавление задачи в планировщик cron для ежедневного запуска в 02:00",
        "cmd": "(crontab -l 2>/dev/null; echo \"0 2 * * * /usr/local/bin/backup.sh\") | crontab -"
      },
      {
        "task": "[HQ-SRV] Проверка списка запланированных задач cron",
        "cmd": "crontab -l"
      },
      {
        "task": "[BR-SRV] Создание каталога для хранения бэкапов на сервере филиала",
        "cmd": "sudo -i && mkdir -p /backup"
      },
      {
        "task": "[BR-SRV] Создать скрипт nano /usr/local/bin/backup.sh (архивирование базы контроллера домена Samba, Kerberos, Ansible, SSH, Chrony и Docker-приложения)",
        "cmd": "#!/bin/bash\nDATE=$(date +%Y-%m-%d_%H-%M)\ntar -czf /backup/br-srv_backup_${DATE}.tar.gz /etc/samba /var/lib/samba/private /etc/krb5.conf /etc/ansible /etc/ssh /etc/chrony /opt/webapp /opt/import 2>/dev/null\nfind /backup -type f -name \"*.tar.gz\" -mtime +7 -delete"
      },
      {
        "task": "[BR-SRV] Выдача прав на выполнение скрипта",
        "cmd": "chmod +x /usr/local/bin/backup.sh"
      },
      {
        "task": "[BR-SRV] Тестовый запуск и проверка архива",
        "cmd": "/usr/local/bin/backup.sh && ls -lh /backup"
      },
      {
        "task": "[BR-SRV] Добавление ежедневного запуска в 02:00 в cron",
        "cmd": "(crontab -l 2>/dev/null; echo \"0 2 * * * /usr/local/bin/backup.sh\") | crontab -"
      },
      {
        "task": "[BR-SRV] Проверка расписания cron",
        "cmd": "crontab -l"
      }
    ]
  },
  {
    "id": "t3_p3",
    "title": "Пункт 3. Веб-аутентификация (web.au-team.irpo)",
    "device": "HQ-SRV / HQ-CLI",
    "commands": [
      {
        "task": "[HQ-SRV] Установка утилиты htpasswd для генерации файла паролей",
        "cmd": "sudo -i && apt update && apt install -y apache2-utils"
      },
      {
        "task": "[HQ-SRV] Создание файла паролей и добавление пользователя WEB с паролем P@ssw0rd",
        "cmd": "htpasswd -cb /etc/nginx/.htpasswd WEB P@ssw0rd"
      },
      {
        "task": "[HQ-SRV] Создание корневой папки для сайта web.au-team.irpo",
        "cmd": "mkdir -p /var/www/web"
      },
      {
        "task": "[HQ-SRV] Создание главной страницы сайта (в одинарных кавычках, чтобы Bash не обрабатывал восклицательные знаки)",
        "cmd": "echo '<h1>Welcome to web.au-team.irpo! Auth OK!</h1>' > /var/www/web/index.html"
      },
      {
        "task": "[HQ-SRV] Создать конфигурацию виртуального хоста nano /etc/nginx/sites-available/web (запрос логина и пароля при открытии сайта на 80-м порту)",
        "cmd": "server {\n    listen 80;\n    server_name web.au-team.irpo;\n    root /var/www/web;\n    index index.html;\n    location / {\n        auth_basic \"Restricted Area\";\n        auth_basic_user_file /etc/nginx/.htpasswd;\n        try_files $uri $uri/ =404;\n    }\n}"
      },
      {
        "task": "[HQ-SRV] Активация конфигурации виртуального хоста",
        "cmd": "ln -sf /etc/nginx/sites-available/web /etc/nginx/sites-enabled/"
      },
      {
        "task": "[HQ-SRV] Проверка синтаксиса Nginx и перезапуск веб-сервера",
        "cmd": "nginx -t && systemctl restart nginx"
      },
      {
        "task": "[HQ-SRV] Добавить в конец файла прямой зоны DNS nano /etc/bind/db.au-team.irpo A-запись для поддомена web",
        "cmd": "web IN A 10.10.10.2"
      },
      {
        "task": "[HQ-SRV] Проверка зоны DNS и перезапуск bind9",
        "cmd": "named-checkzone au-team.irpo /etc/bind/db.au-team.irpo && systemctl restart bind9"
      },
      {
        "task": "[HQ-CLI] Проверка с клиентской машины HQ-CLI (первый запрос вернёт ошибку 401 Unauthorized, второй откроет страницу)",
        "cmd": "D=\"web.au-team.irpo\"\nwget --spider \"http://${D}\"\nwget -qO- --user=WEB --password=P@ssw0rd \"http://${D}\""
      }
    ]
  },
  {
    "id": "t3_p4",
    "title": "Пункт 4. Центр сертификации (CA) и перевод портала на HTTPS",
    "device": "HQ-SRV / HQ-CLI",
    "commands": [
      {
        "task": "[HQ-SRV] Создание каталога для хранения ключей и сертификатов Центра Сертификации",
        "cmd": "sudo -i && mkdir -p /etc/ssl/myca && cd /etc/ssl/myca"
      },
      {
        "task": "[HQ-SRV] Генерация закрытого ключа корневого Центра Сертификации",
        "cmd": "openssl genrsa -out /etc/ssl/myca/ca.key 2048"
      },
      {
        "task": "[HQ-SRV] Создание самоподписанного корневого сертификата CA сроком на 10 лет",
        "cmd": "openssl req -x509 -new -nodes -key /etc/ssl/myca/ca.key -sha256 -days 3650 -out /etc/ssl/myca/ca.crt -subj \"/C=RU/ST=Chelyabinsk/L=Chelyabinsk/O=AU-TEAM/CN=AU-TEAM Root CA\""
      },
      {
        "task": "[HQ-SRV] Генерация закрытого ключа для веб-портала moodle.au-team.irpo",
        "cmd": "openssl genrsa -out /etc/ssl/myca/moodle.key 2048"
      },
      {
        "task": "[HQ-SRV] Формирование запроса на подпись сертификата (CSR)",
        "cmd": "openssl req -new -key /etc/ssl/myca/moodle.key -out /etc/ssl/myca/moodle.csr -subj \"/C=RU/ST=Chelyabinsk/L=Chelyabinsk/O=AU-TEAM/CN=moodle.au-team.irpo\""
      },
      {
        "task": "[HQ-SRV] Создать файл расширений nano /etc/ssl/myca/moodle.ext (указание SubjectAltName, обязательное для современных браузеров)",
        "cmd": "authorityKeyIdentifier=keyid,issuer\nbasicConstraints=CA:FALSE\nkeyUsage = digitalSignature, nonRepudiation, keyEncipherment, dataEncipherments\nsubjectAltName = @alt_names\n\n[alt_names]\nDNS.1 = moodle.au-team.irpo"
      },
      {
        "task": "[HQ-SRV] Подпись сертификата сервера корневым ключом CA",
        "cmd": "openssl x509 -req -in /etc/ssl/myca/moodle.csr -CA /etc/ssl/myca/ca.crt -CAkey /etc/ssl/myca/ca.key -CAcreateserial -out /etc/ssl/myca/moodle.crt -days 365 -sha256 -extfile /etc/ssl/myca/moodle.ext"
      },
      {
        "task": "[HQ-SRV] Возврат в домашнюю директорию",
        "cmd": "cd ~"
      },
      {
        "task": "[HQ-SRV] Очистить и привести конфиг nano /etc/nginx/sites-available/moodle к виду с принудительным редиректом HTTP -> HTTPS",
        "cmd": "server {\n    listen 80;\n    listen 8080;\n    server_name moodle.au-team.irpo;\n    return 301 https://$host$request_uri;\n}\n\nserver {\n    listen 443 ssl;\n    server_name moodle.au-team.irpo;\n    ssl_certificate /etc/ssl/myca/moodle.crt;\n    ssl_certificate_key /etc/ssl/myca/moodle.key;\n    root /var/www/moodle;\n    index index.html;\n    location / {\n        try_files $uri $uri/ =404;\n    }\n}"
      },
      {
        "task": "[HQ-SRV] Проверка конфигурации, перезапуск Nginx и проверка прослушивания 443-го порта",
        "cmd": "nginx -t && systemctl restart nginx && ss -tulpn | grep 443"
      },
      {
        "task": "[HQ-CLI] Переход в режим суперпользователя",
        "cmd": "sudo -i"
      },
      {
        "task": "[HQ-CLI] Копирование корневого сертификата с HQ-SRV в системное хранилище клиента (ввести пароль P@ssw0rd)",
        "cmd": "scp -P 2027 sshuser@10.10.10.2:/etc/ssl/myca/ca.crt /usr/local/share/ca-certificates/au-team-ca.crt"
      },
      {
        "task": "[HQ-CLI] Обновление списка доверенных корневых сертификатов ОС",
        "cmd": "update-ca-certificates"
      },
      {
        "task": "[HQ-CLI] Проверка защищённого HTTPS-соединения без ошибок сертификата",
        "cmd": "D=\"moodle.au-team.irpo\" && wget -qO- \"https://${D}\""
      }
    ]
  },
  {
    "id": "t3_p5",
    "title": "Пункт 5. Межсетевой экран (iptables)",
    "device": "BR-FW",
    "commands": [
      {
        "task": "[BR-FW] Переход в режим суперпользователя на межсетевом экране филиала",
        "cmd": "sudo -i"
      },
      {
        "task": "[BR-FW] Создать скрипт правил фаервола nano /usr/local/bin/firewall.sh (политика DROP, разрешение OSPF 89, SSH 2027, ICMP и трафика AD)",
        "cmd": "#!/bin/bash\niptables -F\niptables -X\niptables -t nat -F\niptables -P INPUT DROP\niptables -P FORWARD DROP\niptables -P OUTPUT ACCEPT\n\niptables -A INPUT -i lo -j ACCEPT\niptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\niptables -A FORWARD -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\n\niptables -A INPUT -p 89 -j ACCEPT\niptables -A INPUT -p icmp -j ACCEPT\niptables -A INPUT -p tcp --dport 2027 -j ACCEPT\n\niptables -A FORWARD -s 10.20.20.16/28 -j ACCEPT\niptables -A FORWARD -s 10.10.10.0/24 -d 10.20.20.16/28 -p icmp -j ACCEPT\niptables -A FORWARD -s 10.10.10.0/24 -d 10.20.20.16/28 -p tcp --dport 2027 -j ACCEPT\niptables -A FORWARD -s 10.10.10.0/24 -d 10.20.20.16/28 -p tcp -m multiport --dports 53,88,389,445,8080 -j ACCEPT\niptables -A FORWARD -s 10.10.10.0/24 -d 10.20.20.16/28 -p udp -m multiport --dports 53,88,389 -j ACCEPT"
      },
      {
        "task": "[BR-FW] Выдача прав на выполнение скрипта",
        "cmd": "chmod +x /usr/local/bin/firewall.sh"
      },
      {
        "task": "[BR-FW] Применение правил межсетевого экрана",
        "cmd": "/usr/local/bin/firewall.sh"
      },
      {
        "task": "[BR-FW] Добавление запуска правил фаервола при каждой перезагрузке сервера",
        "cmd": "(crontab -l 2>/dev/null; echo \"@reboot /usr/local/bin/firewall.sh\") | crontab -"
      },
      {
        "task": "[BR-FW] Проверка активных правил и сохранения соседства OSPF с BR-RTR в статусе Full",
        "cmd": "iptables -L -n -v && birdc show ospf neighbors"
      }
    ]
  },
  {
    "id": "t3_p6",
    "title": "Пункт 6. Принт-сервер CUPS и сетевой PDF-принтер",
    "device": "HQ-SRV / HQ-CLI",
    "commands": [
      {
        "task": "[HQ-SRV] Установка службы печати CUPS и драйвера виртуального PDF-принтера",
        "cmd": "sudo -i && apt update && apt install -y cups printer-driver-cups-pdf"
      },
      {
        "task": "[HQ-SRV] В файле nano /etc/cups/cupsd.conf заменить Listen localhost:631 на Port 631 и добавить Allow all в блоки <Location /> и <Location /admin>",
        "cmd": "Port 631\n\n<Location />\n  Order allow,deny\n  Allow all\n</Location>\n\n<Location /admin>\n  Order allow,deny\n  Allow all\n</Location>"
      },
      {
        "task": "[HQ-SRV] Включение автозагрузки и перезапуск службы печати",
        "cmd": "systemctl enable --now cups && systemctl restart cups"
      },
      {
        "task": "[HQ-SRV] Разрешение удалённого управления и общего доступа к принтерам в сети",
        "cmd": "cupsctl --remote-any --share-printers"
      },
      {
        "task": "[HQ-SRV] Создание и публикация общего виртуального принтера с именем PDF",
        "cmd": "lpadmin -p PDF -E -v cups-pdf:/ -m lsb/usr/cups-pdf/CUPS-PDF_opt.ppd -o printer-is-shared=true"
      },
      {
        "task": "[HQ-SRV] Проверка статуса принтера (должен быть включён и свободен)",
        "cmd": "lpstat -p -d"
      },
      {
        "task": "[HQ-CLI] Переход в режим суперпользователя",
        "cmd": "sudo -i"
      },
      {
        "task": "[HQ-CLI] Удаление дублирующего файла репозитория Яндекс Браузера",
        "cmd": "rm -f /etc/apt/sources.list.d/yandex-browser.list"
      },
      {
        "task": "[HQ-CLI] Установка клиентских утилит печати",
        "cmd": "apt update && apt install -y cups-client"
      },
      {
        "task": "[HQ-CLI] Подключение сетевого PDF-принтера с сервера HQ-SRV по протоколу IPP",
        "cmd": "lpadmin -p PDF -E -v ipp://10.10.10.2:631/printers/PDF"
      },
      {
        "task": "[HQ-CLI] Назначение подключённого PDF-принтера принтером по умолчанию",
        "cmd": "lpoptions -d PDF"
      },
      {
        "task": "[HQ-CLI] Проверка статуса принтера по умолчанию и отправка тестовой страницы в очередь печати",
        "cmd": "lpstat -p -d && echo \"Test print from HQ-CLI\" | lp"
      }
    ]
  },
  {
    "id": "t3_p7",
    "title": "Пункт 7. Инвентаризация узлов через Ansible",
    "device": "BR-SRV",
    "commands": [
      {
        "task": "[BR-SRV] Переход в root и создание поддиректории для сохранения YAML-отчётов об оборудовании",
        "cmd": "sudo -i && mkdir -p /etc/ansible/PC-INFO"
      },
      {
        "task": "[BR-SRV] Создать плейбук nano /etc/ansible/pc-info.yml (сбор имени и IPv4-адреса серверов и сохранение отчётов на управляющий узел)",
        "cmd": "---\n- name: Collect PC inventory info\n  hosts: servers\n  gather_facts: yes\n  tasks:\n    - name: Save hostname and IP address to YAML file\n      copy:\n        content: |\n          hostname: {{ ansible_hostname }}\n          fqdn: {{ ansible_fqdn }}\n          ip_address: {{ ansible_default_ipv4.address }}\n        dest: \"/etc/ansible/PC-INFO/{{ ansible_fqdn }}.yml\"\n      delegate_to: localhost"
      },
      {
        "task": "[BR-SRV] Запуск плейбука инвентаризации",
        "cmd": "ansible-playbook /etc/ansible/pc-info.yml"
      },
      {
        "task": "[BR-SRV] Проверка создания файлов отчётов и их содержимого",
        "cmd": "ls -la /etc/ansible/PC-INFO && cat /etc/ansible/PC-INFO/*.yml"
      }
    ]
  },
  {
    "id": "t3_p8",
    "title": "Пункт 8. Защита от подбора паролей SSH (fail2ban)",
    "device": "HQ-SRV",
    "commands": [
      {
        "task": "[HQ-SRV] Установка системы предотвращения вторжений fail2ban",
        "cmd": "sudo -i && apt update && apt install -y fail2ban"
      },
      {
        "task": "[HQ-SRV] Создать локальный файл конфигурации nano /etc/fail2ban/jail.local (защита 2027-го порта SSH: бан на 60 секунд после 3 попыток, исключение для BR-SRV)",
        "cmd": "[DEFAULT]\nignoreip = 127.0.0.1/8 ::1 10.20.20.18\nbantime = 60\nfindtime = 600\nmaxretry = 3\n\n[sshd]\nenabled = true\nport = 2027\nfilter = sshd\nlogpath = /var/log/auth.log\nmaxretry = 3\nbantime = 60"
      },
      {
        "task": "[HQ-SRV] Включение автозагрузки и перезапуск службы fail2ban",
        "cmd": "systemctl enable --now fail2ban && systemctl restart fail2ban"
      },
      {
        "task": "[HQ-SRV] Проверка активного статуса защиты тюрьмы sshd",
        "cmd": "fail2ban-client status sshd"
      }
    ]
  },
  {
    "id": "t3_p9",
    "title": "Пункт 9. Защищённое резервное копирование /etc на удалённый узел хранения",
    "device": "HQ-CLI / HQ-SRV",
    "commands": [
      {
        "task": "[HQ-CLI] Переход в режим суперпользователя на узле хранения",
        "cmd": "sudo -i"
      },
      {
        "task": "[HQ-CLI] Создание группы подразделения irpo",
        "cmd": "groupadd -f irpo"
      },
      {
        "task": "[HQ-CLI] Создание учётной записи администратора резервного копирования irpoadmin",
        "cmd": "useradd -m -g irpo -s /bin/bash irpoadmin"
      },
      {
        "task": "[HQ-CLI] Установка пароля для irpoadmin",
        "cmd": "echo \"irpoadmin:P@ssw0rd\" | chpasswd"
      },
      {
        "task": "[HQ-CLI] Создание директории хранилища резервных копий",
        "cmd": "mkdir -p /backup"
      },
      {
        "task": "[HQ-CLI] Назначение irpoadmin единственным владельцем хранилища с правами доступа 700",
        "cmd": "chown -R irpoadmin:irpo /backup && chmod 700 /backup"
      },
      {
        "task": "[HQ-SRV] Переход в режим суперпользователя на источнике данных HQ-SRV",
        "cmd": "sudo -i"
      },
      {
        "task": "[HQ-SRV] Генерация пары SSH-ключей без парольной фразы для автоматической отправки бэкапов",
        "cmd": "ssh-keygen -t rsa -N \"\" -f /root/.ssh/id_rsa"
      },
      {
        "task": "[HQ-SRV] Копирование публичного ключа на узел хранения HQ-CLI (подтвердить yes и ввести пароль P@ssw0rd)",
        "cmd": "ssh-copy-id -p 2027 irpoadmin@10.10.10.34"
      },
      {
        "task": "[HQ-SRV] Создать скрипт nano /usr/local/bin/backup-etc-remote.sh (архивирование /etc, шифрование AES-256 через gpg, отправка по SSH на HQ-CLI и очистка)",
        "cmd": "#!/bin/bash\nDATE=$(date +%Y-%m-%d_%H-%M)\nARCHIVE=\"/tmp/hq-srv_etc_${DATE}.tar.gz\"\nENC_ARCHIVE=\"${ARCHIVE}.gpg\"\ntar -czf \"$ARCHIVE\" /etc 2>/dev/null\ngpg --batch --yes --passphrase \"P@ssw0rd\" --symmetric --cipher-algo AES256 -o \"$ENC_ARCHIVE\" \"$ARCHIVE\"\nscp -P 2027 \"$ENC_ARCHIVE\" irpoadmin@10.10.10.34:/backup/\nrm -f \"$ARCHIVE\" \"$ENC_ARCHIVE\""
      },
      {
        "task": "[HQ-SRV] Выдача прав на выполнение скрипта",
        "cmd": "chmod +x /usr/local/bin/backup-etc-remote.sh"
      },
      {
        "task": "[HQ-SRV] Добавление плана резервного копирования в cron (ежедневно в 03:00)",
        "cmd": "(crontab -l 2>/dev/null; echo \"0 3 * * * /usr/local/bin/backup-etc-remote.sh\") | crontab -"
      },
      {
        "task": "[HQ-SRV] Запуск тестового резервного копирования",
        "cmd": "/usr/local/bin/backup-etc-remote.sh"
      },
      {
        "task": "[HQ-CLI] Проверка доставки зашифрованного архива в хранилище на HQ-CLI",
        "cmd": "ls -lh /backup"
      }
    ]
  }
];
