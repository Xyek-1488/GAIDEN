window.TASK_2_DATA = {
  id: 'task_2',
  title: 'Задание 2',
  subtitle: 'Samba DC, RAID 0, NFS, Chrony, Ansible, Docker, Nginx, DNAT, Яндекс Браузер',
  blocks: [
    {
      id: 't2_p1',
      title: 'Пункт 1. Контроллер домена Samba DC и ввод клиента в домен',
      commands: [
        { cmd: "sudo -i", desc: "[BR-SRV] Переход в режим суперпользователя root." },
        { cmd: "apt update && apt install -y samba smbclient winbind krb5-user krb5-kdc", desc: "[BR-SRV] Установка Samba DC, клиента SMB, службы сопоставления пользователей winbind и компонентов Kerberos." },
        { cmd: "systemctl stop smbd nmbd winbind krb5-kdc krb5-admin-server 2>/dev/null", desc: "[BR-SRV] Остановка фоновых служб, чтобы они не занимали порты домена (88, 389, 445)." },
        { cmd: "systemctl disable smbd nmbd winbind krb5-kdc krb5-admin-server 2>/dev/null", desc: "[BR-SRV] Отключение конфликтующих служб из автозагрузки." },
        { cmd: "rm -rf /var/lib/samba/private/* /etc/samba/smb.conf", desc: "[BR-SRV] Очистка старых баз и конфига Samba перед созданием нового домена." },
        { cmd: "samba-tool domain provision --use-rfc2307 --interactive", desc: "[BR-SRV] Интерактивное развёртывание домена Active Directory (Realm -> Enter; Domain -> Enter; Role -> Enter; DNS -> Enter; Forwarder -> 10.10.10.2; Password -> P@ssw0rd1)." },
        { cmd: "cp -f /var/lib/samba/private/krb5.conf /etc/krb5.conf", desc: "[BR-SRV] Копирование сгенерированного конфига Kerberos в системную папку /etc/." },
        { cmd: "echo \"10.10.10.34 hq-cli.au-team.irpo hq-cli\" >> /etc/hosts", desc: "[BR-SRV] Добавление IP клиента HQ-CLI в hosts, чтобы контроллер не зависал на обратном DNS-запросе." },
        { cmd: "iptables -t mangle -A POSTROUTING -p tcp --tcp-flags SYN,RST SYN -j TCPMSS --set-mss 1300", desc: "[BR-SRV] Ограничение размера TCP-пакетов до 1300 байт для стабильной работы через GRE-туннель." },
        { cmd: "systemctl unmask samba-ad-dc", desc: "[BR-SRV] Снятие блокировки со службы контроллера домена." },
        { cmd: "systemctl enable --now samba-ad-dc", desc: "[BR-SRV] Включение автозагрузки и немедленный запуск контроллера домена." },
        { cmd: "samba-tool domain passwordsettings set --min-pwd-length=8 --account-lockout-threshold=5", desc: "[BR-SRV] Установка политики паролей (от 8 символов, блокировка после 5 неудачных попыток)." },
        { cmd: "samba-tool group add hq", desc: "[BR-SRV] Создание доменной группы hq." },
        { cmd: "for i in 1 2 3 4 5; do samba-tool user create hquser$i P@ssw0rd1; done", desc: "[BR-SRV] Создание 5 доменных пользователей (hquser1–hquser5) с паролем P@ssw0rd1." },
        { cmd: "samba-tool group addmembers hq hquser1,hquser2,hquser3,hquser4,hquser5", desc: "[BR-SRV] Добавление всех 5 пользователей в группу hq." },
        { cmd: "samba-tool group listmembers hq", desc: "[BR-SRV] Проверка состава группы hq." },
        { cmd: "_ldap._tcp IN SRV 0 100 389 br-srv.au-team.irpo.\n_kerberos._tcp IN SRV 0 100 88 br-srv.au-team.irpo.\n_kerberos._udp IN SRV 0 100 88 br-srv.au-team.irpo.\n_ldap._tcp.dc._msdcs IN SRV 0 100 389 br-srv.au-team.irpo.\n_kerberos._tcp.dc._msdcs IN SRV 0 100 88 br-srv.au-team.irpo.", desc: "[HQ-SRV] Добавить в конец файла прямой зоны /etc/bind/db.au-team.irpo служебные SRV-записи для поиска контроллера домена." },
        { cmd: "named-checkzone au-team.irpo /etc/bind/db.au-team.irpo && systemctl restart bind9", desc: "[HQ-SRV] Проверка файла зоны на ошибки и перезапуск DNS-сервера." },
        { cmd: "sudo -i", desc: "[HQ-CLI] Переход в режим суперпользователя." },
        { cmd: "apt update && apt install -y samba winbind libpam-winbind libnss-winbind krb5-user", desc: "[HQ-CLI] Установка клиентских модулей Samba, winbind, PAM/NSS для входа доменных пользователей и клиента Kerberos." },
        { cmd: "systemctl stop smbd nmbd", desc: "[HQ-CLI] Остановка локального файлового сервера Samba." },
        { cmd: "[libdefaults]\ndefault_realm = AU-TEAM.IRPO\ndns_lookup_realm = false\ndns_lookup_kdc = false\nudp_preference_limit = 1\n[realms]\nAU-TEAM.IRPO = {\nkdc = 10.20.20.18\nadmin_server = 10.20.20.18\n}", desc: "[HQ-CLI] Очистить (> /etc/krb5.conf) и вписать в /etc/krb5.conf настройки контроллера домена и Kerberos по TCP." },
        { cmd: "[global]\nworkgroup = AU-TEAM\nsecurity = ads\nrealm = AU-TEAM.IRPO\npassword server = 10.20.20.18\nsmb ports = 445\nclient ipc max protocol = SMB3\nwinbind use default domain = true\nwinbind offline logon = true\nidmap config * : backend = tdb\nidmap config * : range = 3000-7999\nidmap config AU-TEAM : backend = rid\nidmap config AU-TEAM : range = 10000-999999\ntemplate shell = /bin/bash\ntemplate homedir = /home/%U", desc: "[HQ-CLI] Очистить (> /etc/samba/smb.conf) и вписать в /etc/samba/smb.conf настройки клиента Active Directory и маппинг UID/GID." },
        { cmd: "passwd: files sss winbind\ngroup: files sss winbind", desc: "[HQ-CLI] В файле /etc/nsswitch.conf дописать winbind в конец первых двух строк для поиска доменных пользователей." },
        { cmd: "echo \"10.20.20.18 br-srv.au-team.irpo br-srv AU-TEAM\" >> /etc/hosts", desc: "[HQ-CLI] Прописывание имени и адреса контроллера домена в локальный hosts." },
        { cmd: "iptables -t mangle -A POSTROUTING -p tcp --tcp-flags SYN,RST SYN -j TCPMSS --set-mss 1300", desc: "[HQ-CLI] Корректировка размера TCP-пакетов для прохождения через GRE-туннель." },
        { cmd: "pam-auth-update --package", desc: "[HQ-CLI] Регистрация модулей авторизации winbind в системе PAM." },
        { cmd: "net ads join -U Administrator%P@ssw0rd1 -S br-srv.au-team.irpo", desc: "[HQ-CLI] Ввод рабочей станции HQ-CLI в домен au-team.irpo." },
        { cmd: "systemctl enable --now winbind && systemctl restart winbind", desc: "[HQ-CLI] Включение и перезапуск службы winbind." },
        { cmd: "wbinfo -t && wbinfo -u && id hquser1", desc: "[HQ-CLI] Проверка связи с доменом, вывода списка пользователей и UID доменного пользователя hquser1." },
        { cmd: "%hq ALL=(ALL) NOPASSWD: /usr/bin/cat, /usr/bin/grep, /usr/bin/id", desc: "[HQ-CLI] Открыть /etc/sudoers.d/hq-group и вписать права sudo без пароля строго на 3 команды для группы hq." },
        { cmd: "chmod 0440 /etc/sudoers.d/hq-group", desc: "[HQ-CLI] Установка обязательных прав доступа «только чтение» для файла sudoers." }
      ]
    },
    {
      id: 't2_p2',
      title: 'Пункт 2. Дисковый массив RAID 0',
      commands: [
        { cmd: "sudo -i", desc: "[HQ-SRV] Переход в режим суперпользователя." },
        { cmd: "lsblk", desc: "[HQ-SRV] Проверка списка дисков (должны отображаться добавленные sdb и sdc по 1 ГБ)." },
        { cmd: "apt update && apt install -y mdadm", desc: "[HQ-SRV] Установка утилиты управления программными RAID-массивами." },
        { cmd: "mdadm --create --verbose /dev/md0 --level=0 --raid-devices=2 /dev/sdb /dev/sdc", desc: "[HQ-SRV] Объединение двух дисков в массив /dev/md0 уровня RAID 0 (общий объём ~2 ГБ)." },
        { cmd: "mdadm --detail --scan >> /etc/mdadm/mdadm.conf && cp /etc/mdadm/mdadm.conf /etc/mdadm.conf", desc: "[HQ-SRV] Сохранение конфигурации массива, чтобы система помнила его после перезагрузки." },
        { cmd: "update-initramfs -u", desc: "[HQ-SRV] Обновление загрузочного образа ядра для автосборки массива при старте." },
        { cmd: "mkfs.ext4 /dev/md0", desc: "[HQ-SRV] Форматирование RAID-массива в файловую систему ext4." },
        { cmd: "mkdir -p /raid", desc: "[HQ-SRV] Создание каталога для монтирования массива." },
        { cmd: "/dev/md0 /raid ext4 defaults 0 0", desc: "[HQ-SRV] Добавить в конец файла /etc/fstab строку автоматического монтирования массива при старте ОС." },
        { cmd: "mount -a && df -h /raid", desc: "[HQ-SRV] Применение правил монтирования и проверка объёма раздела (~2.0G)." }
      ]
    },
    {
      id: 't2_p3',
      title: 'Пункт 3. Сетевая папка NFS',
      commands: [
        { cmd: "apt install -y nfs-kernel-server", desc: "[HQ-SRV] Установка серверного пакета сетевой файловой системы NFS." },
        { cmd: "mkdir -p /raid/nfs && chmod 777 /raid/nfs", desc: "[HQ-SRV] Создание общей папки внутри RAID-массива с полными правами на чтение и запись." },
        { cmd: "/raid/nfs 10.10.10.32/28(rw,sync,no_subtree_check)", desc: "[HQ-SRV] Добавить в конец файла /etc/exports строку открытия доступа только для подсети клиента HQ-CLI (10.10.10.32/28)." },
        { cmd: "exportfs -ra", desc: "[HQ-SRV] Применение таблицы экспорта общих папок." },
        { cmd: "systemctl enable --now rpcbind nfs-kernel-server && systemctl restart rpcbind nfs-kernel-server", desc: "[HQ-SRV] Запуск и включение автозагрузки служб NFS." },
        { cmd: "showmount -e localhost", desc: "[HQ-SRV] Проверка списка опубликованных сетевых папок." },
        { cmd: "apt install -y nfs-common && mkdir -p /mnt/nfs", desc: "[HQ-CLI] Установка клиентских утилит NFS и создание папки для монтирования." },
        { cmd: "10.10.10.2:/raid/nfs /mnt/nfs nfs defaults,_netdev,vers=4,soft,timeo=30 0 0", desc: "[HQ-CLI] Добавить в конец файла /etc/fstab строку автомонтирования по протоколу NFSv4 с таймаутом 3 секунды." },
        { cmd: "systemctl enable --now rpcbind", desc: "[HQ-CLI] Запуск службы rpcbind на клиенте." },
        { cmd: "mount -v /mnt/nfs && df -h /mnt/nfs", desc: "[HQ-CLI] Подключение сетевой папки и проверка её объёма (~2.0G)." }
      ]
    },
    {
      id: 't2_p4',
      title: 'Пункт 4. Служба точного времени Chrony (Stratum 5)',
      commands: [
        { cmd: "sudo -i && apt update && apt install -y chrony", desc: "[HQ-SRV] Установка службы точного времени chrony на главный сервер времени." },
        { cmd: "allow 10.0.0.0/8\nlocal stratum 5", desc: "[HQ-SRV] В файле /etc/chrony/chrony.conf закомментировать '#' все строки server ntp... и добавить разрешение раздачи времени с уровнем stratum 5." },
        { cmd: "systemctl enable --now chrony && systemctl restart chrony", desc: "[HQ-SRV] Включение и перезапуск сервера времени." },
        { cmd: "sudo -i && apt update && apt install -y chrony", desc: "[HQ-CLI / BR-SRV] Установка службы chrony на клиентских узлах." },
        { cmd: "server 10.10.10.2 iburst", desc: "[HQ-CLI / BR-SRV] В файле /etc/chrony/chrony.conf закомментировать '#' все строки server ntp... и указать адрес нашего сервера времени HQ-SRV." },
        { cmd: "systemctl enable --now chrony && systemctl restart chrony", desc: "[HQ-CLI / BR-SRV] Запуск службы синхронизации." },
        { cmd: "chronyc sources -v", desc: "[HQ-CLI / BR-SRV] Проверка статуса синхронизации (должен появиться символ ^ и Stratum 5)." },
        { cmd: "enable", desc: "[HQ-RTR / BR-RTR] Вход в привилегированный режим роутера." },
        { cmd: "configure", desc: "[HQ-RTR / BR-RTR] Переход в режим глобальной конфигурации." },
        { cmd: "ntp server 10.10.10.2", desc: "[HQ-RTR / BR-RTR] Указание IP-адреса сервера точного времени HQ-SRV." },
        { cmd: "ntp synchronize", desc: "[HQ-RTR / BR-RTR] Включение синхронизации часов роутера." },
        { cmd: "end", desc: "[HQ-RTR / BR-RTR] Выход из режима конфигурации." },
        { cmd: "write memory", desc: "[HQ-RTR / BR-RTR] Сохранение настроек в энергонезависимую память." }
      ]
    },
    {
      id: 't2_p5',
      title: 'Пункт 5. Система автоматизации Ansible',
      commands: [
        { cmd: "sudo -i && apt update && apt install -y openssh-server", desc: "[HQ-CLI] Установка SSH-сервера на рабочую станцию." },
        { cmd: "sed -i 's/#Port 22/Port 2027/' /etc/ssh/sshd_config", desc: "[HQ-CLI] Смена стандартного порта SSH на порт 2027." },
        { cmd: "systemctl enable --now ssh && systemctl restart ssh", desc: "[HQ-CLI] Включение автозагрузки и запуск SSH-сервера." },
        { cmd: "enable", desc: "[HQ-RTR / BR-RTR] Вход в привилегированный режим." },
        { cmd: "configure", desc: "[HQ-RTR / BR-RTR] Переход в режим конфигурации." },
        { cmd: "security none", desc: "[HQ-RTR / BR-RTR] Снятие блокировки входящего управляющего трафика в основном VRF EcoRouterOS для работы SSH." },
        { cmd: "end", desc: "[HQ-RTR / BR-RTR] Выход из режима конфигурации." },
        { cmd: "write memory", desc: "[HQ-RTR / BR-RTR] Сохранение конфигурации роутера." },
        { cmd: "sudo -i && apt update && apt install -y ansible sshpass python3-paramiko", desc: "[BR-SRV] Установка Ansible, утилиты передачи паролей sshpass и Python-библиотеки paramiko." },
        { cmd: "mkdir -p /etc/ansible", desc: "[BR-SRV] Создание рабочего каталога Ansible." },
        { cmd: "[defaults]\ninventory = /etc/ansible/hosts\nhost_key_checking = False\ndeprecation_warnings = False", desc: "[BR-SRV] Вписать в /etc/ansible/ansible.cfg (отключение проверки отпечатков SSH и лишних предупреждений)." },
        { cmd: "[servers]\nhq-srv ansible_host=10.10.10.2 ansible_port=2027 ansible_user=sshuser ansible_password=P@ssw0rd\nhq-cli ansible_host=10.10.10.34 ansible_port=2027 ansible_user=sshuser ansible_password=P@ssw0rd\n[routers]\nhq-rtr ansible_host=10.10.10.1 ansible_user=net_admin ansible_password=P@ssw0rd\nbr-rtr ansible_host=10.20.20.1 ansible_user=net_admin ansible_password=P@ssw0rd\n[routers:vars]\nansible_connection=network_cli\nansible_network_os=vyos", desc: "[BR-SRV] Очистить (> /etc/ansible/hosts) и вписать в /etc/ansible/hosts список серверов и роутеров." },
        { cmd: "ansible servers -m ping", desc: "[BR-SRV] Тестовый опрос доступности серверов Astra Linux (должен вывести зелёный pong)." },
        { cmd: "ansible routers -m vyos_command -a \"commands='show version'\"", desc: "[BR-SRV] Проверка выполнения команды на маршрутизаторах через Ansible." }
      ]
    },
    {
      id: 't2_p6',
      title: 'Пункт 6. Установка Docker и запуск веб-приложения',
      commands: [
        { cmd: "sudo -i && apt update && apt install -y docker.io", desc: "[BR-SRV] Установка движка контейнеризации Docker." },
        { cmd: "systemctl enable --now docker", desc: "[BR-SRV] Включение автозагрузки и запуск службы Docker." },
        { cmd: "mkdir -p /opt/webapp", desc: "[BR-SRV] Создание каталога для файлов веб-приложения." },
        { cmd: "echo \"<h1>AU-TEAM Branch Web App (BR-SRV)</h1>\" > /opt/webapp/index.html", desc: "[BR-SRV] Создание стартовой HTML-страницы приложения." },
        { cmd: "docker run -d --name webapp --restart always -p 8080:80 -v /opt/webapp:/usr/share/nginx/html nginx:alpine", desc: "[BR-SRV] Запуск фонового контейнера с Nginx на образе Alpine, автоперезапуском, пробросом порта 8080 и монтированием /opt/webapp." },
        { cmd: "docker ps && wget -qO- http://localhost:8080", desc: "[BR-SRV] Проверка статуса запущенного контейнера и ответа веб-сервера." }
      ]
    },
    {
      id: 't2_p7',
      title: 'Пункт 7. Развёртывание веб-портала (Moodle / Nginx)',
      commands: [
        { cmd: "sudo -i && apt update && apt install -y nginx", desc: "[HQ-SRV] Установка веб-сервера Nginx." },
        { cmd: "mkdir -p /var/www/moodle", desc: "[HQ-SRV] Создание корневой директории портала." },
        { cmd: "echo \"<h1>AU-TEAM Central Portal (HQ-SRV)</h1>\" > /var/www/moodle/index.html", desc: "[HQ-SRV] Создание главной страницы портала." },
        { cmd: "server {\nlisten 8080;\nserver_name moodle.au-team.irpo 10.10.10.2;\nroot /var/www/moodle;\nindex index.html;\nlocation / {\ntry_files $uri $uri/ =404;\n}\n}", desc: "[HQ-SRV] Создать файл /etc/nginx/sites-available/moodle и вписать конфигурацию виртуального хоста на порту 8080." },
        { cmd: "ln -sf /etc/nginx/sites-available/moodle /etc/nginx/sites-enabled/", desc: "[HQ-SRV] Активация виртуального хоста." },
        { cmd: "nginx -t && systemctl enable --now nginx && systemctl restart nginx", desc: "[HQ-SRV] Проверка конфигурации Nginx, включение автозапуска и перезапуск службы." },
        { cmd: "ss -tulpn | grep 8080", desc: "[HQ-SRV] Проверка того, что порт 8080 прослушивается веб-сервером." },
        { cmd: "moodle IN A 10.10.10.2", desc: "[HQ-SRV] Добавить в конец файла прямой зоны DNS /etc/bind/db.au-team.irpo A-запись для доменного имени портала." },
        { cmd: "named-checkzone au-team.irpo /etc/bind/db.au-team.irpo && systemctl restart bind9", desc: "[HQ-SRV] Проверка зоны DNS на ошибки и перезапуск bind9." }
      ]
    },
    {
      id: 't2_p8',
      title: 'Пункт 8. Статическая трансляция портов (Проброс / DNAT)',
      commands: [
        { cmd: "enable", desc: "[HQ-RTR] Вход в привилегированный режим." },
        { cmd: "configure", desc: "[HQ-RTR] Переход в режим конфигурации." },
        { cmd: "ip nat destination static tcp 172.16.1.2 8080 10.10.10.2 8080", desc: "[HQ-RTR] Проброс внешнего TCP-порта 8080 на веб-портал HQ-SRV." },
        { cmd: "ip nat destination static tcp 172.16.1.2 2027 10.10.10.2 2027", desc: "[HQ-RTR] Проброс внешнего TCP-порта 2027 на SSH-сервер HQ-SRV." },
        { cmd: "end", desc: "[HQ-RTR] Выход из режима конфигурации." },
        { cmd: "write memory", desc: "[HQ-RTR] Сохранение правил проброса в память роутера." },
        { cmd: "enable", desc: "[BR-RTR] Вход в привилегированный режим." },
        { cmd: "configure", desc: "[BR-RTR] Переход в режим конфигурации." },
        { cmd: "ip nat destination static tcp 172.16.2.2 8080 10.20.20.18 8080", desc: "[BR-RTR] Проброс внешнего TCP-порта 8080 на Docker-приложение BR-SRV." },
        { cmd: "ip nat destination static tcp 172.16.2.2 2027 10.20.20.18 2027", desc: "[BR-RTR] Проброс внешнего TCP-порта 2027 на SSH-сервер BR-SRV." },
        { cmd: "end", desc: "[BR-RTR] Выход из режима конфигурации." },
        { cmd: "write memory", desc: "[BR-RTR] Сохранение правил проброса в память роутера." }
      ]
    },
    {
      id: 't2_p9',
      title: 'Пункт 9. Установка Яндекс Браузера',
      commands: [
        { cmd: "sudo -i && apt update && apt install -y wget gnupg2 apt-transport-https", desc: "[HQ-CLI] Установка утилит для скачивания файлов и работы с HTTPS-репозиториями." },
        { cmd: "H=\"repo.yandex.ru\"", desc: "[HQ-CLI] Задание домена репозитория Яндекса в переменную." },
        { cmd: "P=\"yandex-browser/YANDEX-BROWSER-KEY.GPG\"", desc: "[HQ-CLI] Задание пути к файлу GPG-ключа в переменную." },
        { cmd: "wget -qO- \"https://${H}/${P}\" | apt-key add -", desc: "[HQ-CLI] Загрузка и добавление ключа цифровой подписи репозитория Яндекс Браузера." },
        { cmd: "echo \"deb [arch=amd64] https://${H}/yandex-browser/deb beta main\" > /etc/apt/sources.list.d/yandex-browser.list", desc: "[HQ-CLI] Добавление репозитория Яндекс Браузера в список источников apt." },
        { cmd: "apt update && apt install -y yandex-browser-beta", desc: "[HQ-CLI] Обновление списков пакетов и установка Яндекс Браузера." },
        { cmd: "ln -sf /usr/bin/yandex-browser-beta /usr/bin/yandex-browser", desc: "[HQ-CLI] Создание короткой символической ссылки для запуска браузера командой yandex-browser." },
        { cmd: "yandex-browser --version", desc: "[HQ-CLI] Проверка успешной установки и вывод версии браузера." }
      ]
    }
  ]
};

if (typeof APP_DATA !== 'undefined' && Array.isArray(APP_DATA.tasks)) {
  const idx = APP_DATA.tasks.findIndex(t => t.id === 'task_2');
  if (idx !== -1) {
    APP_DATA.tasks[idx] = window.TASK_2_DATA;
  } else {
    APP_DATA.tasks.push(window.TASK_2_DATA);
  }
}
