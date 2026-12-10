const BLOCKS_DATA = [
  {
    "id": "isp",
    "taskGroup": 1,
    "title": "1. Провайдер ISP (ECO1)",
    "device": "ISP",
    "desc": "Базовая настройка провайдера, интерфейсов, маршрутов и PAT (NAT overload)",
    "commands": [
      {
        "task": "Вход в привилегированный режим маршрутизатора",
        "cmd": "enable"
      },
      {
        "task": "Переход в режим глобальной конфигурации",
        "cmd": "configure"
      },
      {
        "task": "Задание полного доменного имени устройства",
        "cmd": "hostname isp.au-team.irpo"
      },
      {
        "task": "Установка часового пояса UTC+5 (Екатеринбург / Челябинск)",
        "cmd": "ntp timezone utc+5"
      },
      {
        "task": "Переход к настройке внешнего логического интерфейса",
        "cmd": "interface ge1"
      },
      {
        "task": "Назначение внешнего IP-адреса и маски подсети",
        "cmd": "ip address 172.26.X.X/16"
      },
      {
        "task": "Объявление интерфейса внешним для трансляции адресов NAT",
        "cmd": "ip nat outside"
      },
      {
        "task": "Выход из настройки интерфейса ge1",
        "cmd": "exit"
      },
      {
        "task": "Переход к настройке логического интерфейса стыка с центральным офисом (HQ)",
        "cmd": "interface ge2"
      },
      {
        "task": "Назначение IP-адреса шлюза для HQ-RTR",
        "cmd": "ip address 172.16.1.1/28"
      },
      {
        "task": "Объявление интерфейса внутренним для NAT",
        "cmd": "ip nat inside"
      },
      {
        "task": "Выход из настройки интерфейса ge2",
        "cmd": "exit"
      },
      {
        "task": "Переход к настройке логического интерфейса стыка с филиалом (BR)",
        "cmd": "interface ge3"
      },
      {
        "task": "Назначение IP-адреса шлюза для BR-RTR",
        "cmd": "ip address 172.16.2.1/28"
      },
      {
        "task": "Объявление интерфейса внутренним для NAT",
        "cmd": "ip nat inside"
      },
      {
        "task": "Выход из настройки интерфейса ge3",
        "cmd": "exit"
      },
      {
        "task": "Переход к физическому порту te0",
        "cmd": "port te0"
      },
      {
        "task": "Создание сервисного экземпляра для обработки трафика на порту",
        "cmd": "service-instance 1"
      },
      {
        "task": "Приём и передача нетегированного трафика",
        "cmd": "encapsulation untagged"
      },
      {
        "task": "Привязка логического интерфейса ge1 к физическому порту te0",
        "cmd": "connect ip interface ge1"
      },
      {
        "task": "Выход из service-instance 1",
        "cmd": "exit"
      },
      {
        "task": "Выход из настройки порта te0",
        "cmd": "exit"
      },
      {
        "task": "Переход к физическому порту te1",
        "cmd": "port te1"
      },
      {
        "task": "Создание сервисного экземпляра на порту te1",
        "cmd": "service-instance 1"
      },
      {
        "task": "Работа с нетегированным трафиком",
        "cmd": "encapsulation untagged"
      },
      {
        "task": "Привязка интерфейса ge2 к порту te1",
        "cmd": "connect ip interface ge2"
      },
      {
        "task": "Выход из service-instance 1",
        "cmd": "exit"
      },
      {
        "task": "Выход из настройки порта te1",
        "cmd": "exit"
      },
      {
        "task": "Переход к физическому порту te2",
        "cmd": "port te2"
      },
      {
        "task": "Создание сервисного экземпляра на порту te2",
        "cmd": "service-instance 1"
      },
      {
        "task": "Работа с нетегированным трафиком",
        "cmd": "encapsulation untagged"
      },
      {
        "task": "Привязка интерфейса ge3 к порту te2",
        "cmd": "connect ip interface ge3"
      },
      {
        "task": "Выход из service-instance 1",
        "cmd": "exit"
      },
      {
        "task": "Выход из настройки порта te2",
        "cmd": "exit"
      },
      {
        "task": "Маршрут по умолчанию в интернет через вышестоящий шлюз",
        "cmd": "ip route 0.0.0.0/0 172.26.X.X"
      },
      {
        "task": "Статический обратный маршрут в серверную сеть центра (VLAN 100)",
        "cmd": "ip route 10.10.10.0/27 172.16.1.2"
      },
      {
        "task": "Статический обратный маршрут в клиентскую сеть центра (VLAN 200)",
        "cmd": "ip route 10.10.10.32/28 172.16.1.2"
      },
      {
        "task": "Статический обратный маршрут в сеть управления центра (VLAN 999)",
        "cmd": "ip route 10.10.10.48/29 172.16.1.2"
      },
      {
        "task": "Статический обратный маршрут во внутренние подсети филиала",
        "cmd": "ip route 10.20.20.0/27 172.16.2.2"
      },
      {
        "task": "Создание пула внутренних адресов центрального офиса для NAT",
        "cmd": "ip nat pool HQ_NAT_POOL 10.10.10.0-10.10.10.63"
      },
      {
        "task": "Создание пула внутренних адресов филиала для NAT",
        "cmd": "ip nat pool BR_NAT_POOL 10.20.20.0-10.20.20.31"
      },
      {
        "task": "Создание пула адресов стыковочной сети центра",
        "cmd": "ip nat pool LINK_HQ_POOL 172.16.1.0-172.16.1.15"
      },
      {
        "task": "Создание пула адресов стыковочной сети филиала",
        "cmd": "ip nat pool LINK_BR_POOL 172.16.2.0-172.16.2.15"
      },
      {
        "task": "Включение трансляции PAT (overload) в интернет для стыковочной сети центра",
        "cmd": "ip nat source dynamic inside-to-outside pool LINK_HQ_POOL overload interface ge1"
      },
      {
        "task": "Включение трансляции PAT в интернет для стыковочной сети филиала",
        "cmd": "ip nat source dynamic inside-to-outside pool LINK_BR_POOL overload interface ge1"
      },
      {
        "task": "Включение трансляции PAT в интернет для всех подсетей центрального офиса",
        "cmd": "ip nat source dynamic inside-to-outside pool HQ_NAT_POOL overload interface ge1"
      },
      {
        "task": "Включение трансляции PAT в интернет для всех подсетей филиала",
        "cmd": "ip nat source dynamic inside-to-outside pool BR_NAT_POOL overload interface ge1"
      },
      {
        "task": "Выход из режима глобальной конфигурации",
        "cmd": "end"
      },
      {
        "task": "Сохранение конфигурации в энергонезависимую память",
        "cmd": "write memory"
      }
    ]
  },
  {
    "id": "hq-rtr",
    "taskGroup": 1,
    "title": "2. Маршрутизатор центрального офиса HQ-RTR (ECO2)",
    "device": "HQ-RTR",
    "desc": "VLAN 100/200/999, NAT, GRE-туннель, OSPF с MD5-аутентификацией и DHCP-сервер",
    "commands": [
      {
        "task": "Вход в привилегированный режим",
        "cmd": "enable"
      },
      {
        "task": "Переход в режим глобальной конфигурации",
        "cmd": "configure"
      },
      {
        "task": "Задание имени маршрутизатора",
        "cmd": "hostname hq-rtr.au-team.irpo"
      },
      {
        "task": "Установка часового пояса UTC+5",
        "cmd": "ntp timezone utc+5"
      },
      {
        "task": "Создание локальной учётной записи администратора",
        "cmd": "username net_admin"
      },
      {
        "task": "Установка пароля для net_admin",
        "cmd": "password P@ssw0rd"
      },
      {
        "task": "Назначение полных прав администратора",
        "cmd": "role admin"
      },
      {
        "task": "Выход из настройки пользователя",
        "cmd": "exit"
      },
      {
        "task": "Переход к внешнему интерфейсу",
        "cmd": "interface ge1"
      },
      {
        "task": "Назначение IP-адреса на стыке с провайдером ISP",
        "cmd": "ip address 172.16.1.2/28"
      },
      {
        "task": "Объявление интерфейса внешним для локального NAT",
        "cmd": "ip nat outside"
      },
      {
        "task": "Принудительное включение интерфейса",
        "cmd": "no shutdown"
      },
      {
        "task": "Выход из интерфейса ge1",
        "cmd": "exit"
      },
      {
        "task": "Переход к интерфейсу подсети серверов (VLAN 100)",
        "cmd": "interface ge2"
      },
      {
        "task": "Назначение IP-адреса шлюза для серверов центра",
        "cmd": "ip address 10.10.10.1/27"
      },
      {
        "task": "Объявление интерфейса внутренним для NAT",
        "cmd": "ip nat inside"
      },
      {
        "task": "Выход из интерфейса ge2",
        "cmd": "exit"
      },
      {
        "task": "Переход к интерфейсу подсети клиентов (VLAN 200)",
        "cmd": "interface ge3"
      },
      {
        "task": "Назначение IP-адреса шлюза для клиентов центра",
        "cmd": "ip address 10.10.10.33/28"
      },
      {
        "task": "Объявление интерфейса внутренним для NAT",
        "cmd": "ip nat inside"
      },
      {
        "task": "Выход из интерфейса ge3",
        "cmd": "exit"
      },
      {
        "task": "Переход к интерфейсу подсети управления (VLAN 999)",
        "cmd": "interface ge4"
      },
      {
        "task": "Назначение IP-адреса шлюза для сети управления",
        "cmd": "ip address 10.10.10.49/29"
      },
      {
        "task": "Объявление интерфейса внутренним для NAT",
        "cmd": "ip nat inside"
      },
      {
        "task": "Выход из интерфейса ge4",
        "cmd": "exit"
      },
      {
        "task": "Переход к физическому внешнему порту te0",
        "cmd": "port te0"
      },
      {
        "task": "Создание сервисного экземпляра для нетегированного трафика",
        "cmd": "service-instance 1"
      },
      {
        "task": "Приём нетегированных кадров",
        "cmd": "encapsulation untagged"
      },
      {
        "task": "Привязка интерфейса ge1 к порту te0",
        "cmd": "connect ip interface ge1"
      },
      {
        "task": "Выход из service-instance 1",
        "cmd": "exit"
      },
      {
        "task": "Выход из настройки порта te0",
        "cmd": "exit"
      },
      {
        "task": "Переход к внутреннему транковому физическому порту te1",
        "cmd": "port te1"
      },
      {
        "task": "Создание экземпляра для обработки VLAN 100",
        "cmd": "service-instance 100"
      },
      {
        "task": "Фильтрация кадров с тегом 802.1Q VLAN 100",
        "cmd": "encapsulation dot1q 100"
      },
      {
        "task": "Снятие одного тега VLAN при передаче кадра на внутренний интерфейс",
        "cmd": "rewrite pop 1"
      },
      {
        "task": "Привязка VLAN 100 к интерфейсу ge2",
        "cmd": "connect ip interface ge2"
      },
      {
        "task": "Выход из service-instance 100",
        "cmd": "exit"
      },
      {
        "task": "Создание экземпляра для обработки VLAN 200",
        "cmd": "service-instance 200"
      },
      {
        "task": "Фильтрация кадров с тегом 802.1Q VLAN 200",
        "cmd": "encapsulation dot1q 200"
      },
      {
        "task": "Снятие тега VLAN 200",
        "cmd": "rewrite pop 1"
      },
      {
        "task": "Привязка VLAN 200 к интерфейсу ge3",
        "cmd": "connect ip interface ge3"
      },
      {
        "task": "Выход из service-instance 200",
        "cmd": "exit"
      },
      {
        "task": "Создание экземпляра для обработки VLAN 999",
        "cmd": "service-instance 999"
      },
      {
        "task": "Фильтрация кадров с тегом 802.1Q VLAN 999",
        "cmd": "encapsulation dot1q 999"
      },
      {
        "task": "Снятие тега VLAN 999",
        "cmd": "rewrite pop 1"
      },
      {
        "task": "Привязка VLAN 999 к интерфейсу ge4",
        "cmd": "connect ip interface ge4"
      },
      {
        "task": "Выход из service-instance 999",
        "cmd": "exit"
      },
      {
        "task": "Выход из настройки порта te1",
        "cmd": "exit"
      },
      {
        "task": "Маршрут по умолчанию через провайдера ISP",
        "cmd": "ip route 0.0.0.0/0 172.16.1.1"
      },
      {
        "task": "Пул внутренних адресов центра для локального NAT",
        "cmd": "ip nat pool HQ_LOCAL_NAT 10.10.10.0-10.10.10.63"
      },
      {
        "task": "Включение трансляции NAT при выходе трафика через внешний интерфейс ge1",
        "cmd": "ip nat source dynamic inside-to-outside pool HQ_LOCAL_NAT overload interface ge1"
      },
      {
        "task": "Создание виртуального туннельного интерфейса GRE",
        "cmd": "interface tunnel.1"
      },
      {
        "task": "Назначение туннельного IP-адреса со стороны центра",
        "cmd": "ip address 10.10.10.161/30"
      },
      {
        "task": "Указание конечных точек GRE-туннеля (от внешнего IP центра до внешнего IP филиала)",
        "cmd": "ip tunnel 172.16.1.2 172.16.2.2 mode gre"
      },
      {
        "task": "Включение туннельного интерфейса",
        "cmd": "no shutdown"
      },
      {
        "task": "Выход из настройки tunnel.1",
        "cmd": "exit"
      },
      {
        "task": "Повторный вход в интерфейс tunnel.1 для настройки OSPF",
        "cmd": "interface tunnel.1"
      },
      {
        "task": "Включение анонсирования туннеля в нулевой области OSPFv2",
        "cmd": "ip ospf 1 area 0.0.0.0"
      },
      {
        "task": "Включение криптографической MD5-аутентификации OSPF в туннеле",
        "cmd": "ip ospf authentication message-digest"
      },
      {
        "task": "Установка ключа №1 и пароля для MD5-проверки соседей OSPF",
        "cmd": "ip ospf message-digest-key 1 md5 P@ssw0rd"
      },
      {
        "task": "Выход из tunnel.1",
        "cmd": "exit"
      },
      {
        "task": "Переход к интерфейсу серверной сети",
        "cmd": "interface ge2"
      },
      {
        "task": "Добавление сети 10.10.10.0/27 в область OSPF 0.0.0.0",
        "cmd": "ip ospf 1 area 0.0.0.0"
      },
      {
        "task": "Выход из ge2",
        "cmd": "exit"
      },
      {
        "task": "Переход к интерфейсу клиентской сети",
        "cmd": "interface ge3"
      },
      {
        "task": "Добавление сети 10.10.10.32/28 в область OSPF 0.0.0.0",
        "cmd": "ip ospf 1 area 0.0.0.0"
      },
      {
        "task": "Выход из ge3",
        "cmd": "exit"
      },
      {
        "task": "Создание пула адресов для встроенного DHCP-сервера",
        "cmd": "ip pool CLI_POOL"
      },
      {
        "task": "Указание диапазона выдачи IP-адресов клиентам VLAN 200",
        "cmd": "range 10.10.10.34-10.10.10.46"
      },
      {
        "task": "Выход из настройки пула",
        "cmd": "exit"
      },
      {
        "task": "Создание экземпляра DHCP-сервера №1",
        "cmd": "dhcp-server 1"
      },
      {
        "task": "Привязка созданного пула адресов к DHCP-серверу",
        "cmd": "pool CLI_POOL 1"
      },
      {
        "task": "Передача клиентам адреса шлюза по умолчанию",
        "cmd": "gateway 10.10.10.33"
      },
      {
        "task": "Передача клиентам маски подсети /28",
        "cmd": "mask 255.255.255.240"
      },
      {
        "task": "Передача клиентам адреса локального DNS-сервера HQ-SRV",
        "cmd": "dns 10.10.10.2"
      },
      {
        "task": "Передача клиентам суффикса локального домена",
        "cmd": "domain-name au-team.irpo"
      },
      {
        "task": "Выход из настройки dhcp-server 1",
        "cmd": "exit"
      },
      {
        "task": "Переход к клиентскому интерфейсу VLAN 200",
        "cmd": "interface ge3"
      },
      {
        "task": "Активация DHCP-сервера на интерфейсе ge3",
        "cmd": "dhcp-server 1"
      },
      {
        "task": "Выход из ge3",
        "cmd": "exit"
      },
      {
        "task": "Выход из режима конфигурации",
        "cmd": "end"
      },
      {
        "task": "Сохранение настроек в память",
        "cmd": "write memory"
      }
    ]
  },
  {
    "id": "br-rtr",
    "taskGroup": 1,
    "title": "3. Маршрутизатор филиала BR-RTR (ECO3)",
    "device": "BR-RTR",
    "desc": "Настройка стыка с ISP и BR-FW, NAT, GRE-туннеля и OSPF с MD5",
    "commands": [
      {
        "task": "Вход в привилегированный режим",
        "cmd": "enable"
      },
      {
        "task": "Переход в режим глобальной конфигурации",
        "cmd": "configure"
      },
      {
        "task": "Задание имени маршрутизатора филиала",
        "cmd": "hostname br-rtr.au-team.irpo"
      },
      {
        "task": "Установка часового пояса UTC+5",
        "cmd": "ntp timezone utc+5"
      },
      {
        "task": "Создание учётной записи администратора",
        "cmd": "username net_admin"
      },
      {
        "task": "Установка пароля",
        "cmd": "password P@ssw0rd"
      },
      {
        "task": "Назначение прав администратора",
        "cmd": "role admin"
      },
      {
        "task": "Выход из настройки пользователя",
        "cmd": "exit"
      },
      {
        "task": "Переход к внешнему интерфейсу",
        "cmd": "interface ge1"
      },
      {
        "task": "Назначение IP-адреса на стыке с провайдером ISP",
        "cmd": "ip address 172.16.2.2/28"
      },
      {
        "task": "Объявление интерфейса внешним для NAT",
        "cmd": "ip nat outside"
      },
      {
        "task": "Выход из ge1",
        "cmd": "exit"
      },
      {
        "task": "Переход к внутреннему интерфейсу стыка с межсетевым экраном BR-FW",
        "cmd": "interface ge2"
      },
      {
        "task": "Назначение IP-адреса на стыке с BR-FW",
        "cmd": "ip address 10.20.20.1/30"
      },
      {
        "task": "Объявление интерфейса внутренним для NAT",
        "cmd": "ip nat inside"
      },
      {
        "task": "Выход из ge2",
        "cmd": "exit"
      },
      {
        "task": "Переход к физическому порту te0",
        "cmd": "port te0"
      },
      {
        "task": "Создание сервисного экземпляра",
        "cmd": "service-instance 1"
      },
      {
        "task": "Приём нетегированных кадров",
        "cmd": "encapsulation untagged"
      },
      {
        "task": "Привязка ge1 к порту te0",
        "cmd": "connect ip interface ge1"
      },
      {
        "task": "Выход из service-instance 1",
        "cmd": "exit"
      },
      {
        "task": "Выход из порта te0",
        "cmd": "exit"
      },
      {
        "task": "Переход к физическому порту te1",
        "cmd": "port te1"
      },
      {
        "task": "Создание сервисного экземпляра",
        "cmd": "service-instance 1"
      },
      {
        "task": "Приём нетегированных кадров",
        "cmd": "encapsulation untagged"
      },
      {
        "task": "Привязка ge2 к порту te1",
        "cmd": "connect ip interface ge2"
      },
      {
        "task": "Выход из service-instance 1",
        "cmd": "exit"
      },
      {
        "task": "Выход из порта te1",
        "cmd": "exit"
      },
      {
        "task": "Маршрут по умолчанию в интернет через ISP",
        "cmd": "ip route 0.0.0.0/0 172.16.2.1"
      },
      {
        "task": "Пул внутренних адресов филиала для локального NAT",
        "cmd": "ip nat pool BR_LOCAL_NAT 10.20.20.0-10.20.20.31"
      },
      {
        "task": "Включение трансляции NAT при выходе трафика через внешний интерфейс ge1",
        "cmd": "ip nat source dynamic inside-to-outside pool BR_LOCAL_NAT overload interface ge1"
      },
      {
        "task": "Создание зеркального GRE-туннеля",
        "cmd": "interface tunnel.1"
      },
      {
        "task": "Назначение туннельного IP-адреса со стороны филиала",
        "cmd": "ip address 10.10.10.162/30"
      },
      {
        "task": "Указание конечных точек GRE-туннеля (от внешнего IP филиала до внешнего IP центра)",
        "cmd": "ip tunnel 172.16.2.2 172.16.1.2 mode gre"
      },
      {
        "task": "Выход из настройки tunnel.1",
        "cmd": "exit"
      },
      {
        "task": "Вход в tunnel.1 для настройки OSPF",
        "cmd": "interface tunnel.1"
      },
      {
        "task": "Включение туннеля в нулевую область OSPF",
        "cmd": "ip ospf 1 area 0.0.0.0"
      },
      {
        "task": "Включение MD5-аутентификации OSPF",
        "cmd": "ip ospf authentication message-digest"
      },
      {
        "task": "Установка ключа №1 и пароля MD5 (должен совпадать с HQ-RTR)",
        "cmd": "ip ospf message-digest-key 1 md5 P@ssw0rd"
      },
      {
        "task": "Выход из tunnel.1",
        "cmd": "exit"
      },
      {
        "task": "Переход к интерфейсу стыка с BR-FW",
        "cmd": "interface ge2"
      },
      {
        "task": "Включение OSPF на стыке с межсетевым экраном для получения маршрутов филиала",
        "cmd": "ip ospf 1 area 0.0.0.0"
      },
      {
        "task": "Выход из ge2",
        "cmd": "exit"
      },
      {
        "task": "Выход из режима конфигурации",
        "cmd": "end"
      },
      {
        "task": "Сохранение настроек в память",
        "cmd": "write memory"
      }
    ]
  },
  {
    "id": "br-fw",
    "taskGroup": 1,
    "title": "4. Межсетевой экран BR-FW (Филиал)",
    "device": "BR-FW",
    "desc": "Сеть Debian, маршрутизация IPv4, защита SSH (порт 2027) и динамическая маршрутизация BIRD2",
    "commands": [
      {
        "task": "Переход в режим суперпользователя root",
        "cmd": "sudo -i"
      },
      {
        "task": "Установка сетевого имени машины",
        "cmd": "hostnamectl set-hostname br-fw.au-team.irpo"
      },
      {
        "task": "Установка системного часового пояса",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg"
      },
      {
        "task": "Вписать в /etc/network/interfaces настройки внешнего (eth0) и внутреннего (eth1) интерфейсов",
        "cmd": "auto eth0\niface eth0 inet static\naddress 10.20.20.2\nnetmask 255.255.255.252\ngateway 10.20.20.1\ndns-nameservers 8.8.8.8 77.88.8.8\nauto eth1\niface eth1 inet static\naddress 10.20.20.17\nnetmask 255.255.255.240"
      },
      {
        "task": "Временное указание публичного DNS для скачивания пакетов",
        "cmd": "echo \"nameserver 8.8.8.8\" > /etc/resolv.conf"
      },
      {
        "task": "Применение сетевых настроек",
        "cmd": "systemctl restart networking"
      },
      {
        "task": "Включение маршрутизации транзитных IPv4-пакетов между сетевыми картами",
        "cmd": "echo \"net.ipv4.ip_forward=1\" >> /etc/sysctl.conf && sysctl -p"
      },
      {
        "task": "Создание пользователя sshuser с UID 2027 и домашним каталогом",
        "cmd": "useradd -u 2027 -m -s /bin/bash sshuser"
      },
      {
        "task": "Установка пароля для sshuser",
        "cmd": "echo \"sshuser:P@ssw0rd\" | chpasswd"
      },
      {
        "task": "Выдача пользователю sshuser полных прав sudo без запроса пароля",
        "cmd": "echo \"sshuser ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/sshuser && chmod 0440 /etc/sudoers.d/sshuser"
      },
      {
        "task": "Создание файла с приветственным баннером при входе по SSH",
        "cmd": "echo \"Authorized access only\" > /etc/ssh/banner"
      },
      {
        "task": "Удаление старых параметров из конфига SSH-сервера",
        "cmd": "sed -i -e '/^Port/d' -e '/^PermitRootLogin/d' -e '/^AllowUsers/d' -e '/^MaxAuthTries/d' -e '/^Banner/d' /etc/ssh/sshd_config"
      },
      {
        "task": "Перевод SSH на порт 2027, запрет входа root, ограничение попыток входа до 2 и подключение баннера",
        "cmd": "printf \"\\nPort 2027\\nPermitRootLogin no\\nAllowUsers sshuser\\nMaxAuthTries 2\\nBanner /etc/ssh/banner\\n\" >> /etc/ssh/sshd_config"
      },
      {
        "task": "Перезапуск службы SSH с новыми параметрами безопасности",
        "cmd": "systemctl restart ssh"
      },
      {
        "task": "Установка демона динамической маршрутизации BIRD2",
        "cmd": "apt-get update && apt-get install -y bird2"
      },
      {
        "task": "Вписать в /etc/bird/bird.conf настройку OSPF v2 на eth0 и пассивного анонса eth1",
        "cmd": "router id 10.20.20.2;\nprotocol device { scan time 10; }\nprotocol kernel { ipv4 { import all; export all; }; }\nprotocol ospf v2 MyOSPF {\nipv4 { import all; export all; };\narea 0.0.0.0 {\ninterface \"eth0\" { type broadcast; hello 10; dead 40; };\ninterface \"eth1\" { stub; };\n};\n}"
      },
      {
        "task": "Включение автозагрузки и запуск службы динамической маршрутизации BIRD",
        "cmd": "systemctl enable --now bird && systemctl restart bird"
      },
      {
        "task": "Замена внешних DNS-серверов на локальный DNS центрального офиса HQ-SRV",
        "cmd": "sed -i 's/8.8.8.8 77.88.8.8/10.10.10.2/g' /etc/network/interfaces"
      },
      {
        "task": "Применение локального DNS-сервера",
        "cmd": "echo \"nameserver 10.10.10.2\" > /etc/resolv.conf && systemctl restart networking"
      }
    ]
  },
  {
    "id": "hq-srv",
    "taskGroup": 1,
    "title": "5. Сервер центрального офиса HQ-SRV (VLAN 100)",
    "device": "HQ-SRV",
    "desc": "Базовая настройка сети, SSH и развёртывание DNS-сервера BIND9 (прямая и обратная зоны)",
    "commands": [
      {
        "task": "Переход в режим суперпользователя",
        "cmd": "sudo -i"
      },
      {
        "task": "Задание полного имени сервера",
        "cmd": "hostnamectl set-hostname hq-srv.au-team.irpo"
      },
      {
        "task": "Установка часового пояса",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg"
      },
      {
        "task": "Вписать в /etc/network/interfaces статическую настройку интерфейса eth0",
        "cmd": "auto eth0\niface eth0 inet manual\nauto eth0.100\niface eth0.100 inet static\naddress 10.10.10.2\nnetmask 255.255.255.224\ngateway 10.10.10.1\ndns-nameservers 8.8.8.8 77.88.8.8\nvlan-raw-device eth0"
      },
      {
        "task": "Применение сети с временным доступом к внешнему DNS",
        "cmd": "echo \"nameserver 8.8.8.8\" > /etc/resolv.conf && systemctl restart networking"
      },
      {
        "task": "Создание пользователя sshuser (UID 2027) и установка пароля",
        "cmd": "useradd -u 2027 -m -s /bin/bash sshuser && echo \"sshuser:P@ssw0rd\" | chpasswd"
      },
      {
        "task": "Выдача прав sudo без пароля",
        "cmd": "echo \"sshuser ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/sshuser && chmod 0440 /etc/sudoers.d/sshuser"
      },
      {
        "task": "Создание текста баннера SSH",
        "cmd": "echo \"Authorized access only\" > /etc/ssh/banner"
      },
      {
        "task": "Очистка старых директив SSH",
        "cmd": "sed -i -e '/^Port/d' -e '/^PermitRootLogin/d' -e '/^AllowUsers/d' -e '/^MaxAuthTries/d' -e '/^Banner/d' /etc/ssh/sshd_config"
      },
      {
        "task": "Настройка порта 2027, запрета root, лимита попыток и баннера",
        "cmd": "printf \"\\nPort 2027\\nPermitRootLogin no\\nAllowUsers sshuser\\nMaxAuthTries 2\\nBanner /etc/ssh/banner\\n\" >> /etc/ssh/sshd_config"
      },
      {
        "task": "Перезапуск SSH-сервера",
        "cmd": "systemctl restart ssh"
      },
      {
        "task": "Установка DNS-сервера BIND9 и утилит проверки",
        "cmd": "apt-get update && apt-get install -y bind9 bind9utils dnsutils"
      },
      {
        "task": "Вписать в /etc/bind/named.conf.options пересылку внешних запросов и рекурсию",
        "cmd": "options {\ndirectory \"/var/cache/bind\";\nforwarders { 77.88.8.7; 77.88.8.3; };\nallow-query { any; };\nallow-recursion { any; };\ndnssec-validation no;\nlisten-on-v6 { any; };\n};"
      },
      {
        "task": "Добавить в конец /etc/bind/named.conf.local объявление прямой и обратной локальных зон DNS",
        "cmd": "zone \"au-team.irpo\" { type master; file \"/etc/bind/db.au-team.irpo\"; };\nzone \"10.in-addr.arpa\" { type master; file \"/etc/bind/db.10\"; };"
      },
      {
        "task": "Создать файл прямой зоны /etc/bind/db.au-team.irpo (A-записи доменов)",
        "cmd": "$TTL 86400\n@ IN SOA ns.au-team.irpo. root.au-team.irpo. ( 2026112001 3600 1800 604800 86400 )\n@ IN NS ns.au-team.irpo.\nns IN A 10.10.10.2\nhq-srv IN A 10.10.10.2\nhq-rtr IN A 10.10.10.1\nhq-cli IN A 10.10.10.34\nbr-rtr IN A 10.20.20.1\nbr-fw IN A 10.20.20.2\nbr-srv IN A 10.20.20.18"
      },
      {
        "task": "Создать файл обратной зоны /etc/bind/db.10 (PTR-записи)",
        "cmd": "$TTL 86400\n@ IN SOA ns.au-team.irpo. root.au-team.irpo. ( 2026112001 3600 1800 604800 86400 )\n@ IN NS ns.au-team.irpo.\n2.10.10 IN PTR hq-srv.au-team.irpo.\n1.10.10 IN PTR hq-rtr.au-team.irpo.\n34.10.10 IN PTR hq-cli.au-team.irpo.\n1.20.20 IN PTR br-rtr.au-team.irpo.\n2.20.20 IN PTR br-fw.au-team.irpo.\n18.20.20 IN PTR br-srv.au-team.irpo."
      },
      {
        "task": "Проверка синтаксиса конфигов и файлов прямой и обратной зон DNS",
        "cmd": "named-checkconf && named-checkzone au-team.irpo /etc/bind/db.au-team.irpo && named-checkzone 10.in-addr.arpa /etc/bind/db.10"
      },
      {
        "task": "Перевод сервера на использование собственного DNS",
        "cmd": "sed -i 's/8.8.8.8 77.88.8.8/10.10.10.2/g' /etc/network/interfaces"
      },
      {
        "task": "Запуск службы BIND9 и перезапуск сети",
        "cmd": "echo \"nameserver 10.10.10.2\" > /etc/resolv.conf && systemctl enable --now bind9 && systemctl restart bind9 && systemctl restart networking"
      }
    ]
  },
  {
    "id": "br-srv",
    "taskGroup": 1,
    "title": "6. Сервер филиала BR-SRV",
    "device": "BR-SRV",
    "desc": "Базовая настройка сети с локальным DNS и защищённый доступ SSH",
    "commands": [
      {
        "task": "Переход в режим суперпользователя",
        "cmd": "sudo -i"
      },
      {
        "task": "Задание сетевого имени сервера филиала",
        "cmd": "hostnamectl set-hostname br-srv.au-team.irpo"
      },
      {
        "task": "Установка часового пояса",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg"
      },
      {
        "task": "Вписать в /etc/network/interfaces статическую настройку интерфейса eth0",
        "cmd": "auto eth0\niface eth0 inet static\naddress 10.20.20.18\nnetmask 255.255.255.240\ngateway 10.20.20.17\ndns-nameservers 10.10.10.2"
      },
      {
        "task": "Применение сетевых настроек и локального DNS",
        "cmd": "echo \"nameserver 10.10.10.2\" > /etc/resolv.conf && systemctl restart networking"
      },
      {
        "task": "Создание пользователя sshuser с UID 2027 и паролем",
        "cmd": "useradd -u 2027 -m -s /bin/bash sshuser && echo \"sshuser:P@ssw0rd\" | chpasswd"
      },
      {
        "task": "Настройка беспарольного sudo",
        "cmd": "echo \"sshuser ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/sshuser && chmod 0440 /etc/sudoers.d/sshuser"
      },
      {
        "task": "Создание файла баннера SSH",
        "cmd": "echo \"Authorized access only\" > /etc/ssh/banner"
      },
      {
        "task": "Удаление старых строк из конфига SSH",
        "cmd": "sed -i -e '/^Port/d' -e '/^PermitRootLogin/d' -e '/^AllowUsers/d' -e '/^MaxAuthTries/d' -e '/^Banner/d' /etc/ssh/sshd_config"
      },
      {
        "task": "Настройка порта 2027, запрета входа root, максимума 2 попыток и баннера",
        "cmd": "printf \"\\nPort 2027\\nPermitRootLogin no\\nAllowUsers sshuser\\nMaxAuthTries 2\\nBanner /etc/ssh/banner\\n\" >> /etc/ssh/sshd_config"
      },
      {
        "task": "Перезапуск службы SSH",
        "cmd": "systemctl restart ssh"
      }
    ]
  },
  {
    "id": "hq-cli",
    "taskGroup": 1,
    "title": "7. Клиентская машина HQ-CLI (VLAN 200)",
    "device": "HQ-CLI",
    "desc": "Получение адреса по DHCP и проверка связности с филиалом и DNS",
    "commands": [
      {
        "task": "Переход в режим суперпользователя",
        "cmd": "sudo -i"
      },
      {
        "task": "Задание сетевого имени клиента",
        "cmd": "hostnamectl set-hostname hq-cli.au-team.irpo"
      },
      {
        "task": "Установка часового пояса",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg"
      },
      {
        "task": "Вписать в /etc/network/interfaces автоматическое получение адреса по DHCP",
        "cmd": "auto eth0\niface eth0 inet manual\nauto eth0.200\niface eth0.200 inet dhcp\nvlan-raw-device eth0"
      },
      {
        "task": "Применение настроек DHCP",
        "cmd": "systemctl restart networking"
      },
      {
        "task": "Проверка полученного по DHCP IP-адреса (10.10.10.34/28)",
        "cmd": "ip a show eth0"
      },
      {
        "task": "Проверка сквозной связи с сервером филиала по доменному имени",
        "cmd": "ping -c 3 br-srv.au-team.irpo"
      },
      {
        "task": "Проверка разрешения внешних имён через DNS-сервер HQ-SRV",
        "cmd": "nslookup ya.ru"
      }
    ]
  }
];
