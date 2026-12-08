const BLOCKS_DATA = [
  {
    "id": "task1_all",
    "title": "Задание 1 (Полный курс)",
    "subtitle": "Все устройства: ISP, HQ-RTR, BR-RTR, BR-FW, HQ-SRV, BR-SRV, HQ-CLI",
    "commands": [
      {
        "context": "ISP (ECO1) • Базовая настройка",
        "cmd": "enable",
        "task": "Вход в привилегированный режим маршрутизатора."
      },
      {
        "context": "ISP (ECO1) • Базовая настройка",
        "cmd": "configure",
        "task": "Переход в режим глобальной конфигурации."
      },
      {
        "context": "ISP (ECO1) • Базовая настройка",
        "cmd": "hostname isp.au-team.irpo",
        "task": "Задание полного доменного имени устройства."
      },
      {
        "context": "ISP (ECO1) • Базовая настройка",
        "cmd": "ntp timezone utc+5",
        "task": "Установка часового пояса UTC+5 (Екатеринбург / Челябинск)."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge1 (Внешний)",
        "cmd": "interface ge1",
        "task": "Переход к настройке внешнего логического интерфейса."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge1 (Внешний)",
        "cmd": "ip address 192.168.0.200/24",
        "task": "Назначение внешнего IP-адреса и маски подсети."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge1 (Внешний)",
        "cmd": "ip nat outside",
        "task": "Объявление интерфейса внешним для трансляции адресов NAT."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge1 (Внешний)",
        "cmd": "exit",
        "task": "Выход из настройки интерфейса ge1."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge2 (Стык с HQ)",
        "cmd": "interface ge2",
        "task": "Переход к настройке логического интерфейса стыка с центральным офисом (HQ)."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge2 (Стык с HQ)",
        "cmd": "ip address 172.16.1.1/28",
        "task": "Назначение IP-адреса шлюза для HQ-RTR."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge2 (Стык с HQ)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge2 (Стык с HQ)",
        "cmd": "exit",
        "task": "Выход из настройки интерфейса ge2."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge3 (Стык с BR)",
        "cmd": "interface ge3",
        "task": "Переход к настройке логического интерфейса стыка с филиалом (BR)."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge3 (Стык с BR)",
        "cmd": "ip address 172.16.2.1/28",
        "task": "Назначение IP-адреса шлюза для BR-RTR."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge3 (Стык с BR)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "ISP (ECO1) • Интерфейс ge3 (Стык с BR)",
        "cmd": "exit",
        "task": "Выход из настройки интерфейса ge3."
      },
      {
        "context": "ISP (ECO1) • Физический порт te0",
        "cmd": "port te0",
        "task": "Переход к физическому порту te0."
      },
      {
        "context": "ISP (ECO1) • Физический порт te0",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра для обработки трафика на порту."
      },
      {
        "context": "ISP (ECO1) • Физический порт te0",
        "cmd": "encapsulation untagged",
        "task": "Приём и передача нетегированного трафика."
      },
      {
        "context": "ISP (ECO1) • Физический порт te0",
        "cmd": "connect ip interface ge1",
        "task": "Привязка логического интерфейса ge1 к физическому порту te0."
      },
      {
        "context": "ISP (ECO1) • Физический порт te0",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "ISP (ECO1) • Физический порт te0",
        "cmd": "exit",
        "task": "Выход из настройки порта te0."
      },
      {
        "context": "ISP (ECO1) • Физический порт te1",
        "cmd": "port te1",
        "task": "Переход к физическому порту te1."
      },
      {
        "context": "ISP (ECO1) • Физический порт te1",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра на порту te1."
      },
      {
        "context": "ISP (ECO1) • Физический порт te1",
        "cmd": "encapsulation untagged",
        "task": "Работа с нетегированным трафиком."
      },
      {
        "context": "ISP (ECO1) • Физический порт te1",
        "cmd": "connect ip interface ge2",
        "task": "Привязка интерфейса ge2 к порту te1."
      },
      {
        "context": "ISP (ECO1) • Физический порт te1",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "ISP (ECO1) • Физический порт te1",
        "cmd": "exit",
        "task": "Выход из настройки порта te1."
      },
      {
        "context": "ISP (ECO1) • Физический порт te2",
        "cmd": "port te2",
        "task": "Переход к физическому порту te2."
      },
      {
        "context": "ISP (ECO1) • Физический порт te2",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра на порту te2."
      },
      {
        "context": "ISP (ECO1) • Физический порт te2",
        "cmd": "encapsulation untagged",
        "task": "Работа с нетегированным трафиком."
      },
      {
        "context": "ISP (ECO1) • Физический порт te2",
        "cmd": "connect ip interface ge3",
        "task": "Привязка интерфейса ge3 к порту te2."
      },
      {
        "context": "ISP (ECO1) • Физический порт te2",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "ISP (ECO1) • Физический порт te2",
        "cmd": "exit",
        "task": "Выход из настройки порта te2."
      },
      {
        "context": "ISP (ECO1) • Маршрутизация",
        "cmd": "ip route 0.0.0.0/0 192.168.0.1",
        "task": "Маршрут по умолчанию в интернет через вышестоящий шлюз."
      },
      {
        "context": "ISP (ECO1) • Маршрутизация",
        "cmd": "ip route 10.10.10.0/27 172.16.1.2",
        "task": "Статический обратный маршрут в серверную сеть центра (VLAN 100)."
      },
      {
        "context": "ISP (ECO1) • Маршрутизация",
        "cmd": "ip route 10.10.10.32/28 172.16.1.2",
        "task": "Статический обратный маршрут в клиентскую сеть центра (VLAN 200)."
      },
      {
        "context": "ISP (ECO1) • Маршрутизация",
        "cmd": "ip route 10.10.10.48/29 172.16.1.2",
        "task": "Статический обратный маршрут в сеть управления центра (VLAN 999)."
      },
      {
        "context": "ISP (ECO1) • Маршрутизация",
        "cmd": "ip route 10.20.20.0/27 172.16.2.2",
        "task": "Статический обратный маршрут во внутренние подсети филиала."
      },
      {
        "context": "ISP (ECO1) • Настройка NAT",
        "cmd": "ip nat pool HQ_NAT_POOL 10.10.10.0-10.10.10.63",
        "task": "Создание пула внутренних адресов центрального офиса для NAT."
      },
      {
        "context": "ISP (ECO1) • Настройка NAT",
        "cmd": "ip nat pool BR_NAT_POOL 10.20.20.0-10.20.20.31",
        "task": "Создание пула внутренних адресов филиала для NAT."
      },
      {
        "context": "ISP (ECO1) • Настройка NAT",
        "cmd": "ip nat pool LINK_HQ_POOL 172.16.1.0-172.16.1.15",
        "task": "Создание пула адресов стыковочной сети центра."
      },
      {
        "context": "ISP (ECO1) • Настройка NAT",
        "cmd": "ip nat pool LINK_BR_POOL 172.16.2.0-172.16.2.15",
        "task": "Создание пула адресов стыковочной сети филиала."
      },
      {
        "context": "ISP (ECO1) • Настройка NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool LINK_HQ_POOL overload interface ge1",
        "task": "Включение трансляции PAT (overload) в интернет для стыковочной сети центра."
      },
      {
        "context": "ISP (ECO1) • Настройка NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool LINK_BR_POOL overload interface ge1",
        "task": "Включение трансляции PAT в интернет для стыковочной сети филиала."
      },
      {
        "context": "ISP (ECO1) • Настройка NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool HQ_NAT_POOL overload interface ge1",
        "task": "Включение трансляции PAT в интернет для всех подсетей центрального офиса."
      },
      {
        "context": "ISP (ECO1) • Настройка NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool BR_NAT_POOL overload interface ge1",
        "task": "Включение трансляции PAT в интернет для всех подсетей филиала."
      },
      {
        "context": "ISP (ECO1) • Сохранение",
        "cmd": "end",
        "task": "Выход из режима глобальной конфигурации."
      },
      {
        "context": "ISP (ECO1) • Сохранение",
        "cmd": "write memory",
        "task": "Сохранение конфигурации в энергонезависимую память."
      },
      {
        "context": "HQ-RTR (ECO2) • Базовая настройка",
        "cmd": "enable",
        "task": "Вход в привилегированный режим."
      },
      {
        "context": "HQ-RTR (ECO2) • Базовая настройка",
        "cmd": "configure",
        "task": "Переход в режим глобальной конфигурации."
      },
      {
        "context": "HQ-RTR (ECO2) • Базовая настройка",
        "cmd": "hostname hq-rtr.au-team.irpo",
        "task": "Задание имени маршрутизатора."
      },
      {
        "context": "HQ-RTR (ECO2) • Базовая настройка",
        "cmd": "ntp timezone utc+5",
        "task": "Установка часового пояса UTC+5."
      },
      {
        "context": "HQ-RTR (ECO2) • Учётная запись",
        "cmd": "username net_admin",
        "task": "Создание локальной учётной записи администратора."
      },
      {
        "context": "HQ-RTR (ECO2) • Учётная запись",
        "cmd": "password P@ssw0rd",
        "task": "Установка пароля для net_admin."
      },
      {
        "context": "HQ-RTR (ECO2) • Учётная запись",
        "cmd": "role admin",
        "task": "Назначение полных прав администратора."
      },
      {
        "context": "HQ-RTR (ECO2) • Учётная запись",
        "cmd": "exit",
        "task": "Выход из настройки пользователя."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "interface ge1",
        "task": "Переход к внешнему интерфейсу."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "ip address 172.16.1.2/28",
        "task": "Назначение IP-адреса на стыке с провайдером ISP."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "ip nat outside",
        "task": "Объявление интерфейса внешним для локального NAT."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "no shutdown",
        "task": "Принудительное включение интерфейса."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "exit",
        "task": "Выход из интерфейса ge1."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "interface ge2",
        "task": "Переход к интерфейсу подсети серверов (VLAN 100)."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "ip address 10.10.10.1/27",
        "task": "Назначение IP-адреса шлюза для серверов центра."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "exit",
        "task": "Выход из интерфейса ge2."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "interface ge3",
        "task": "Переход к интерфейсу подсети клиентов (VLAN 200)."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "ip address 10.10.10.33/28",
        "task": "Назначение IP-адреса шлюза для клиентов центра."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "exit",
        "task": "Выход из интерфейса ge3."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "interface ge4",
        "task": "Переход к интерфейсу подсети управления (VLAN 999)."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "ip address 10.10.10.49/29",
        "task": "Назначение IP-адреса шлюза для сети управления."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "HQ-RTR (ECO2) • Интерфейсы (ge1–ge4)",
        "cmd": "exit",
        "task": "Выход из интерфейса ge4."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "port te0",
        "task": "Переход к физическому внешнему порту te0."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра для нетегированного трафика."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "encapsulation untagged",
        "task": "Приём нетегированных кадров."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "connect ip interface ge1",
        "task": "Привязка интерфейса ge1 к порту te0."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из настройки порта te0."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "port te1",
        "task": "Переход к внутреннему транковому физическому порту te1."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "service-instance 100",
        "task": "Создание экземпляра для обработки VLAN 100."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "encapsulation dot1q 100",
        "task": "Фильтрация кадров с тегом 802.1Q VLAN 100."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "rewrite pop 1",
        "task": "Снятие одного тега VLAN при передаче кадра на внутренний интерфейс."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "connect ip interface ge2",
        "task": "Привязка VLAN 100 к интерфейсу ge2."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 100."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "service-instance 200",
        "task": "Создание экземпляра для обработки VLAN 200."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "encapsulation dot1q 200",
        "task": "Фильтрация кадров с тегом 802.1Q VLAN 200."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "rewrite pop 1",
        "task": "Снятие тега VLAN 200."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "connect ip interface ge3",
        "task": "Привязка VLAN 200 к интерфейсу ge3."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 200."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "service-instance 999",
        "task": "Создание экземпляра для обработки VLAN 999."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "encapsulation dot1q 999",
        "task": "Фильтрация кадров с тегом 802.1Q VLAN 999."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "rewrite pop 1",
        "task": "Снятие тега VLAN 999."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "connect ip interface ge4",
        "task": "Привязка VLAN 999 к интерфейсу ge4."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 999."
      },
      {
        "context": "HQ-RTR (ECO2) • Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из настройки порта te1."
      },
      {
        "context": "HQ-RTR (ECO2) • Маршрут и NAT",
        "cmd": "ip route 0.0.0.0/0 172.16.1.1",
        "task": "Маршрут по умолчанию через провайдера ISP."
      },
      {
        "context": "HQ-RTR (ECO2) • Маршрут и NAT",
        "cmd": "ip nat pool HQ_LOCAL_NAT 10.10.10.0-10.10.10.63",
        "task": "Пул внутренних адресов центра для локального NAT."
      },
      {
        "context": "HQ-RTR (ECO2) • Маршрут и NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool HQ_LOCAL_NAT overload interface ge1",
        "task": "Включение трансляции NAT при выходе трафика через внешний интерфейс ge1."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "interface tunnel.1",
        "task": "Создание виртуального туннельного интерфейса GRE."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "ip address 10.10.10.161/30",
        "task": "Назначение туннельного IP-адреса со стороны центра."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "ip tunnel 172.16.1.2 172.16.2.2 mode gre",
        "task": "Указание конечных точек GRE-туннеля (от внешнего IP центра до внешнего IP филиала)."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "no shutdown",
        "task": "Включение туннельного интерфейса."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из настройки tunnel.1."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "interface tunnel.1",
        "task": "Повторный вход в интерфейс tunnel.1 для настройки OSPF."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "ip ospf 1 area 0.0.0.0",
        "task": "Включение анонсирования туннеля в нулевой области OSPFv2."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "ip ospf authentication message-digest",
        "task": "Включение криптографической MD5-аутентификации OSPF в туннеле."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "ip ospf message-digest-key 1 md5 P@ssw0rd",
        "task": "Установка ключа №1 и пароля для MD5-проверки соседей OSPF."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из tunnel.1."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "interface ge2",
        "task": "Переход к интерфейсу серверной сети."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "ip ospf 1 area 0.0.0.0",
        "task": "Добавление сети 10.10.10.0/27 в область OSPF 0.0.0.0."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из ge2."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "interface ge3",
        "task": "Переход к интерфейсу клиентской сети."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "ip ospf 1 area 0.0.0.0",
        "task": "Добавление сети 10.10.10.32/28 в область OSPF 0.0.0.0."
      },
      {
        "context": "HQ-RTR (ECO2) • GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из ge3."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "ip pool CLI_POOL",
        "task": "Создание пула адресов для встроенного DHCP-сервера."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "range 10.10.10.34-10.10.10.46",
        "task": "Указание диапазона выдачи IP-адресов клиентам VLAN 200."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "exit",
        "task": "Выход из настройки пула."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "dhcp-server 1",
        "task": "Создание экземпляра DHCP-сервера №1."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "pool CLI_POOL 1",
        "task": "Привязка созданного пула адресов к DHCP-серверу."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "gateway 10.10.10.33",
        "task": "Передача клиентам адреса шлюза по умолчанию."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "mask 255.255.255.240",
        "task": "Передача клиентам маски подсети /28."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "dns 10.10.10.2",
        "task": "Передача клиентам адреса локального DNS-сервера HQ-SRV."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "domain-name au-team.irpo",
        "task": "Передача клиентам суффикса локального домена."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "exit",
        "task": "Выход из настройки dhcp-server 1."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "interface ge3",
        "task": "Переход к клиентскому интерфейсу VLAN 200."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "dhcp-server 1",
        "task": "Активация DHCP-сервера на интерфейсе ge3."
      },
      {
        "context": "HQ-RTR (ECO2) • DHCP-сервер",
        "cmd": "exit",
        "task": "Выход из ge3."
      },
      {
        "context": "HQ-RTR (ECO2) • Сохранение",
        "cmd": "end",
        "task": "Выход из режима конфигурации."
      },
      {
        "context": "HQ-RTR (ECO2) • Сохранение",
        "cmd": "write memory",
        "task": "Сохранение настроек в память."
      },
      {
        "context": "BR-RTR (ECO3) • Базовая настройка",
        "cmd": "enable",
        "task": "Вход в привилегированный режим."
      },
      {
        "context": "BR-RTR (ECO3) • Базовая настройка",
        "cmd": "configure",
        "task": "Переход в режим глобальной конфигурации."
      },
      {
        "context": "BR-RTR (ECO3) • Базовая настройка",
        "cmd": "hostname br-rtr.au-team.irpo",
        "task": "Задание имени маршрутизатора филиала."
      },
      {
        "context": "BR-RTR (ECO3) • Базовая настройка",
        "cmd": "ntp timezone utc+5",
        "task": "Установка часового пояса UTC+5."
      },
      {
        "context": "BR-RTR (ECO3) • Учётная запись",
        "cmd": "username net_admin",
        "task": "Создание учётной записи администратора."
      },
      {
        "context": "BR-RTR (ECO3) • Учётная запись",
        "cmd": "password P@ssw0rd",
        "task": "Установка пароля."
      },
      {
        "context": "BR-RTR (ECO3) • Учётная запись",
        "cmd": "role admin",
        "task": "Назначение прав администратора."
      },
      {
        "context": "BR-RTR (ECO3) • Учётная запись",
        "cmd": "exit",
        "task": "Выход из настройки пользователя."
      },
      {
        "context": "BR-RTR (ECO3) • Интерфейсы (ge1, ge2)",
        "cmd": "interface ge1",
        "task": "Переход к внешнему интерфейсу."
      },
      {
        "context": "BR-RTR (ECO3) • Интерфейсы (ge1, ge2)",
        "cmd": "ip address 172.16.2.2/28",
        "task": "Назначение IP-адреса на стыке с провайдером ISP."
      },
      {
        "context": "BR-RTR (ECO3) • Интерфейсы (ge1, ge2)",
        "cmd": "ip nat outside",
        "task": "Объявление интерфейса внешним для NAT."
      },
      {
        "context": "BR-RTR (ECO3) • Интерфейсы (ge1, ge2)",
        "cmd": "exit",
        "task": "Выход из ge1."
      },
      {
        "context": "BR-RTR (ECO3) • Интерфейсы (ge1, ge2)",
        "cmd": "interface ge2",
        "task": "Переход к внутреннему интерфейсу стыка с межсетевым экраном BR-FW."
      },
      {
        "context": "BR-RTR (ECO3) • Интерфейсы (ge1, ge2)",
        "cmd": "ip address 10.20.20.1/30",
        "task": "Назначение IP-адреса на стыке с BR-FW."
      },
      {
        "context": "BR-RTR (ECO3) • Интерфейсы (ge1, ge2)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "BR-RTR (ECO3) • Интерфейсы (ge1, ge2)",
        "cmd": "exit",
        "task": "Выход из ge2."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "port te0",
        "task": "Переход к физическому порту te0."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "encapsulation untagged",
        "task": "Приём нетегированных кадров."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "connect ip interface ge1",
        "task": "Привязка ge1 к порту te0."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "exit",
        "task": "Выход из порта te0."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "port te1",
        "task": "Переход к физическому порту te1."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "encapsulation untagged",
        "task": "Приём нетегированных кадров."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "connect ip interface ge2",
        "task": "Привязка ge2 к порту te1."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "BR-RTR (ECO3) • Физические порты (te0, te1)",
        "cmd": "exit",
        "task": "Выход из порта te1."
      },
      {
        "context": "BR-RTR (ECO3) • Маршрут и NAT",
        "cmd": "ip route 0.0.0.0/0 172.16.2.1",
        "task": "Маршрут по умолчанию в интернет через ISP."
      },
      {
        "context": "BR-RTR (ECO3) • Маршрут и NAT",
        "cmd": "ip nat pool BR_LOCAL_NAT 10.20.20.0-10.20.20.31",
        "task": "Пул внутренних адресов филиала для локального NAT."
      },
      {
        "context": "BR-RTR (ECO3) • Маршрут и NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool BR_LOCAL_NAT overload interface ge1",
        "task": "Включение трансляции NAT при выходе трафика через внешний интерфейс ge1."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "interface tunnel.1",
        "task": "Создание зеркального GRE-туннеля."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "ip address 10.10.10.162/30",
        "task": "Назначение туннельного IP-адреса со стороны филиала."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "ip tunnel 172.16.2.2 172.16.1.2 mode gre",
        "task": "Указание конечных точек GRE-туннеля (от внешнего IP филиала до внешнего IP центра)."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из настройки tunnel.1."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "interface tunnel.1",
        "task": "Вход в tunnel.1 для настройки OSPF."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "ip ospf 1 area 0.0.0.0",
        "task": "Включение туннеля в нулевую область OSPF."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "ip ospf authentication message-digest",
        "task": "Включение MD5-аутентификации OSPF."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "ip ospf message-digest-key 1 md5 P@ssw0rd",
        "task": "Установка ключа №1 и пароля MD5 (должен совпадать с HQ-RTR)."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из tunnel.1."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "interface ge2",
        "task": "Переход к интерфейсу стыка с BR-FW."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "ip ospf 1 area 0.0.0.0",
        "task": "Включение OSPF на стыке с межсетевым экраном для получения маршрутов филиала."
      },
      {
        "context": "BR-RTR (ECO3) • GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из ge2."
      },
      {
        "context": "BR-RTR (ECO3) • Сохранение",
        "cmd": "end",
        "task": "Выход из режима конфигурации."
      },
      {
        "context": "BR-RTR (ECO3) • Сохранение",
        "cmd": "write memory",
        "task": "Сохранение настроек в память."
      },
      {
        "context": "BR-FW • Система и сеть",
        "cmd": "sudo -i",
        "task": "Переход в режим суперпользователя root."
      },
      {
        "context": "BR-FW • Система и сеть",
        "cmd": "hostnamectl set-hostname br-fw.au-team.irpo",
        "task": "Установка сетевого имени машины."
      },
      {
        "context": "BR-FW • Система и сеть",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg",
        "task": "Установка системного часового пояса."
      },
      {
        "context": "BR-FW • Система и сеть",
        "cmd": "auto eth0\niface eth0 inet static\naddress 10.20.20.2\nnetmask 255.255.255.252\ngateway 10.20.20.1\ndns-nameservers 8.8.8.8 77.88.8.8\nauto eth1\niface eth1 inet static\naddress 10.20.20.17\nnetmask 255.255.255.240",
        "task": "Вписать в nano /etc/network/interfaces настройки внешнего (eth0) и внутреннего (eth1) интерфейсов."
      },
      {
        "context": "BR-FW • Система и сеть",
        "cmd": "echo \"nameserver 8.8.8.8\" > /etc/resolv.conf",
        "task": "Временное указание публичного DNS для скачивания пакетов."
      },
      {
        "context": "BR-FW • Система и сеть",
        "cmd": "systemctl restart networking",
        "task": "Применение сетевых настроек."
      },
      {
        "context": "BR-FW • Система и сеть",
        "cmd": "echo \"net.ipv4.ip_forward=1\" >> /etc/sysctl.conf && sysctl -p",
        "task": "Включение маршрутизации транзитных IPv4-пакетов между сетевыми картами."
      },
      {
        "context": "BR-FW • Пользователи и SSH",
        "cmd": "useradd -u 2027 -m -s /bin/bash sshuser",
        "task": "Создание пользователя sshuser с UID 2027 и домашним каталогом."
      },
      {
        "context": "BR-FW • Пользователи и SSH",
        "cmd": "echo \"sshuser:P@ssw0rd\" | chpasswd",
        "task": "Установка пароля для sshuser."
      },
      {
        "context": "BR-FW • Пользователи и SSH",
        "cmd": "echo \"sshuser ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/sshuser && chmod 0440 /etc/sudoers.d/sshuser",
        "task": "Выдача пользователю sshuser полных прав sudo без запроса пароля."
      },
      {
        "context": "BR-FW • Пользователи и SSH",
        "cmd": "echo \"Authorized access only\" > /etc/ssh/banner",
        "task": "Создание файла с приветственным баннером при входе по SSH."
      },
      {
        "context": "BR-FW • Пользователи и SSH",
        "cmd": "sed -i -e '/^Port/d' -e '/^PermitRootLogin/d' -e '/^AllowUsers/d' -e '/^MaxAuthTries/d' -e '/^Banner/d' /etc/ssh/sshd_config",
        "task": "Удаление старых параметров из конфига SSH-сервера."
      },
      {
        "context": "BR-FW • Пользователи и SSH",
        "cmd": "printf \"\\nPort 2027\\nPermitRootLogin no\\nAllowUsers sshuser\\nMaxAuthTries 2\\nBanner /etc/ssh/banner\\n\" >> /etc/ssh/sshd_config",
        "task": "Перевод SSH на порт 2027, запрет входа root, ограничение попыток входа до 2 и подключение баннера."
      },
      {
        "context": "BR-FW • Пользователи и SSH",
        "cmd": "systemctl restart ssh",
        "task": "Перезапуск службы SSH с новыми параметрами безопасности."
      },
      {
        "context": "BR-FW • Маршрутизация BIRD2",
        "cmd": "apt-get update && apt-get install -y bird2",
        "task": "Установка демона динамической маршрутизации BIRD2 (после раскомментирования репозиториев)."
      },
      {
        "context": "BR-FW • Маршрутизация BIRD2",
        "cmd": "router id 10.20.20.2;\nprotocol device { scan time 10; }\nprotocol kernel { ipv4 { import all; export all; }; }\nprotocol ospf v2 MyOSPF {\nipv4 { import all; export all; };\narea 0.0.0.0 {\ninterface \"eth0\" { type broadcast; hello 10; dead 40; };\ninterface \"eth1\" { stub; };\n};\n}",
        "task": "Очистить (> /etc/bird/bird.conf) и вписать в nano /etc/bird/bird.conf конфигурацию OSPF v2."
      },
      {
        "context": "BR-FW • Маршрутизация BIRD2",
        "cmd": "systemctl enable --now bird && systemctl restart bird",
        "task": "Включение автозагрузки и запуск службы динамической маршрутизации BIRD."
      },
      {
        "context": "BR-FW • Локальный DNS",
        "cmd": "sed -i 's/8.8.8.8 77.88.8.8/10.10.10.2/g' /etc/network/interfaces",
        "task": "Замена внешних DNS-серверов на локальный DNS центрального офиса HQ-SRV."
      },
      {
        "context": "BR-FW • Локальный DNS",
        "cmd": "echo \"nameserver 10.10.10.2\" > /etc/resolv.conf && systemctl restart networking",
        "task": "Применение локального DNS-сервера."
      },
      {
        "context": "HQ-SRV • Система и сеть",
        "cmd": "sudo -i",
        "task": "Переход в режим суперпользователя."
      },
      {
        "context": "HQ-SRV • Система и сеть",
        "cmd": "hostnamectl set-hostname hq-srv.au-team.irpo",
        "task": "Задание полного имени сервера."
      },
      {
        "context": "HQ-SRV • Система и сеть",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg",
        "task": "Установка часового пояса."
      },
      {
        "context": "HQ-SRV • Система и сеть",
        "cmd": "auto eth0\niface eth0 inet static\naddress 10.10.10.2\nnetmask 255.255.255.224\ngateway 10.10.10.1\ndns-nameservers 8.8.8.8 77.88.8.8",
        "task": "Вписать в nano /etc/network/interfaces статическую настройку интерфейса eth0."
      },
      {
        "context": "HQ-SRV • Система и сеть",
        "cmd": "echo \"nameserver 8.8.8.8\" > /etc/resolv.conf && systemctl restart networking",
        "task": "Применение сети с временным доступом к внешнему DNS."
      },
      {
        "context": "HQ-SRV • Пользователи и SSH",
        "cmd": "useradd -u 2027 -m -s /bin/bash sshuser && echo \"sshuser:P@ssw0rd\" | chpasswd",
        "task": "Создание пользователя sshuser (UID 2027) и установка пароля."
      },
      {
        "context": "HQ-SRV • Пользователи и SSH",
        "cmd": "echo \"sshuser ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/sshuser && chmod 0440 /etc/sudoers.d/sshuser",
        "task": "Выдача прав sudo без пароля."
      },
      {
        "context": "HQ-SRV • Пользователи и SSH",
        "cmd": "echo \"Authorized access only\" > /etc/ssh/banner",
        "task": "Создание текста баннера SSH."
      },
      {
        "context": "HQ-SRV • Пользователи и SSH",
        "cmd": "sed -i -e '/^Port/d' -e '/^PermitRootLogin/d' -e '/^AllowUsers/d' -e '/^MaxAuthTries/d' -e '/^Banner/d' /etc/ssh/sshd_config",
        "task": "Очистка старых директив SSH."
      },
      {
        "context": "HQ-SRV • Пользователи и SSH",
        "cmd": "printf \"\\nPort 2027\\nPermitRootLogin no\\nAllowUsers sshuser\\nMaxAuthTries 2\\nBanner /etc/ssh/banner\\n\" >> /etc/ssh/sshd_config",
        "task": "Настройка порта 2027, запрета root, лимита попыток и баннера."
      },
      {
        "context": "HQ-SRV • Пользователи и SSH",
        "cmd": "systemctl restart ssh",
        "task": "Перезапуск SSH-сервера."
      },
      {
        "context": "HQ-SRV • DNS-сервер BIND9",
        "cmd": "apt-get update && apt-get install -y bind9 bind9utils dnsutils",
        "task": "Установка DNS-сервера BIND9 и утилит проверки."
      },
      {
        "context": "HQ-SRV • DNS-сервер BIND9",
        "cmd": "options {\ndirectory \"/var/cache/bind\";\nforwarders { 77.88.8.7; 77.88.8.3; };\nallow-query { any; };\nallow-recursion { any; };\ndnssec-validation no;\nlisten-on-v6 { any; };\n};",
        "task": "Вписать в nano /etc/bind/named.conf.options настройку пересылки внешних DNS-запросов и рекурсии."
      },
      {
        "context": "HQ-SRV • DNS-сервер BIND9",
        "cmd": "zone \"au-team.irpo\" { type master; file \"/etc/bind/db.au-team.irpo\"; };\nzone \"10.in-addr.arpa\" { type master; file \"/etc/bind/db.10\"; };",
        "task": "Добавить в конец nano /etc/bind/named.conf.local объявление прямой и обратной локальных зон DNS."
      },
      {
        "context": "HQ-SRV • DNS-сервер BIND9",
        "cmd": "$TTL 86400\n@ IN SOA ns.au-team.irpo. root.au-team.irpo. ( 2026112001 3600 1800 604800 86400 )\n@ IN NS ns.au-team.irpo.\nns IN A 10.10.10.2\nhq-srv IN A 10.10.10.2\nhq-rtr IN A 10.10.10.1\nhq-cli IN A 10.10.10.34\nbr-rtr IN A 10.20.20.1\nbr-fw IN A 10.20.20.2\nbr-srv IN A 10.20.20.18",
        "task": "Создать файл прямой зоны nano /etc/bind/db.au-team.irpo (A-записи)."
      },
      {
        "context": "HQ-SRV • DNS-сервер BIND9",
        "cmd": "$TTL 86400\n@ IN SOA ns.au-team.irpo. root.au-team.irpo. ( 2026112001 3600 1800 604800 86400 )\n@ IN NS ns.au-team.irpo.\n2.10.10 IN PTR hq-srv.au-team.irpo.\n1.10.10 IN PTR hq-rtr.au-team.irpo.\n34.10.10 IN PTR hq-cli.au-team.irpo.\n1.20.20 IN PTR br-rtr.au-team.irpo.\n2.20.20 IN PTR br-fw.au-team.irpo.\n18.20.20 IN PTR br-srv.au-team.irpo.",
        "task": "Создать файл обратной зоны nano /etc/bind/db.10 (PTR-записи)."
      },
      {
        "context": "HQ-SRV • DNS-сервер BIND9",
        "cmd": "named-checkconf && named-checkzone au-team.irpo /etc/bind/db.au-team.irpo && named-checkzone 10.in-addr.arpa /etc/bind/db.10",
        "task": "Проверка синтаксиса конфигов и файлов прямой и обратной зон DNS."
      },
      {
        "context": "HQ-SRV • DNS-сервер BIND9",
        "cmd": "sed -i 's/8.8.8.8 77.88.8.8/10.10.10.2/g' /etc/network/interfaces",
        "task": "Перевод сервера на использование собственного DNS."
      },
      {
        "context": "HQ-SRV • DNS-сервер BIND9",
        "cmd": "echo \"nameserver 10.10.10.2\" > /etc/resolv.conf && systemctl enable --now bind9 && systemctl restart bind9 && systemctl restart networking",
        "task": "Запуск службы BIND9 и перезапуск сети."
      },
      {
        "context": "BR-SRV • Система и сеть",
        "cmd": "sudo -i",
        "task": "Переход в режим суперпользователя."
      },
      {
        "context": "BR-SRV • Система и сеть",
        "cmd": "hostnamectl set-hostname br-srv.au-team.irpo",
        "task": "Задание сетевого имени сервера филиала."
      },
      {
        "context": "BR-SRV • Система и сеть",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg",
        "task": "Установка часового пояса."
      },
      {
        "context": "BR-SRV • Система и сеть",
        "cmd": "auto eth0\niface eth0 inet static\naddress 10.20.20.18\nnetmask 255.255.255.240\ngateway 10.20.20.17\ndns-nameservers 10.10.10.2",
        "task": "Вписать в nano /etc/network/interfaces статическую настройку интерфейса eth0."
      },
      {
        "context": "BR-SRV • Система и сеть",
        "cmd": "echo \"nameserver 10.10.10.2\" > /etc/resolv.conf && systemctl restart networking",
        "task": "Применение сетевых настроек и локального DNS."
      },
      {
        "context": "BR-SRV • Пользователи и SSH",
        "cmd": "useradd -u 2027 -m -s /bin/bash sshuser && echo \"sshuser:P@ssw0rd\" | chpasswd",
        "task": "Создание пользователя sshuser с UID 2027 и паролем."
      },
      {
        "context": "BR-SRV • Пользователи и SSH",
        "cmd": "echo \"sshuser ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/sshuser && chmod 0440 /etc/sudoers.d/sshuser",
        "task": "Настройка беспарольного sudo."
      },
      {
        "context": "BR-SRV • Пользователи и SSH",
        "cmd": "echo \"Authorized access only\" > /etc/ssh/banner",
        "task": "Создание файла баннера SSH."
      },
      {
        "context": "BR-SRV • Пользователи и SSH",
        "cmd": "sed -i -e '/^Port/d' -e '/^PermitRootLogin/d' -e '/^AllowUsers/d' -e '/^MaxAuthTries/d' -e '/^Banner/d' /etc/ssh/sshd_config",
        "task": "Удаление старых строк из конфига SSH."
      },
      {
        "context": "BR-SRV • Пользователи и SSH",
        "cmd": "printf \"\\nPort 2027\\nPermitRootLogin no\\nAllowUsers sshuser\\nMaxAuthTries 2\\nBanner /etc/ssh/banner\\n\" >> /etc/ssh/sshd_config",
        "task": "Настройка порта 2027, запрета входа root, максимума 2 попыток и баннера."
      },
      {
        "context": "BR-SRV • Пользователи и SSH",
        "cmd": "systemctl restart ssh",
        "task": "Перезапуск службы SSH."
      },
      {
        "context": "HQ-CLI • Базовая настройка и DHCP",
        "cmd": "sudo -i",
        "task": "Переход в режим суперпользователя."
      },
      {
        "context": "HQ-CLI • Базовая настройка и DHCP",
        "cmd": "hostnamectl set-hostname hq-cli.au-team.irpo",
        "task": "Задание сетевого имени клиента."
      },
      {
        "context": "HQ-CLI • Базовая настройка и DHCP",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg",
        "task": "Установка часового пояса."
      },
      {
        "context": "HQ-CLI • Базовая настройка и DHCP",
        "cmd": "auto eth0\niface eth0 inet dhcp",
        "task": "Вписать в nano /etc/network/interfaces автоматическое получение адреса по DHCP."
      },
      {
        "context": "HQ-CLI • Базовая настройка и DHCP",
        "cmd": "systemctl restart networking",
        "task": "Применение настроек DHCP."
      },
      {
        "context": "HQ-CLI • Проверка связи",
        "cmd": "ip a show eth0",
        "task": "Проверка полученного по DHCP IP-адреса (10.10.10.34/28)."
      },
      {
        "context": "HQ-CLI • Проверка связи",
        "cmd": "ping -c 3 br-srv.au-team.irpo",
        "task": "Проверка сквозной связи с сервером филиала по доменному имени."
      },
      {
        "context": "HQ-CLI • Проверка связи",
        "cmd": "nslookup ya.ru",
        "task": "Проверка разрешения внешних имён через DNS-сервер HQ-SRV."
      }
    ]
  },
  {
    "id": "block1_isp",
    "title": "1. Провайдер ISP (ECO1)",
    "subtitle": "Базовая настройка, интерфейсы, порты, маршрутизация и NAT",
    "commands": [
      {
        "context": "Базовая настройка",
        "cmd": "enable",
        "task": "Вход в привилегированный режим маршрутизатора."
      },
      {
        "context": "Базовая настройка",
        "cmd": "configure",
        "task": "Переход в режим глобальной конфигурации."
      },
      {
        "context": "Базовая настройка",
        "cmd": "hostname isp.au-team.irpo",
        "task": "Задание полного доменного имени устройства."
      },
      {
        "context": "Базовая настройка",
        "cmd": "ntp timezone utc+5",
        "task": "Установка часового пояса UTC+5 (Екатеринбург / Челябинск)."
      },
      {
        "context": "Интерфейс ge1 (Внешний)",
        "cmd": "interface ge1",
        "task": "Переход к настройке внешнего логического интерфейса."
      },
      {
        "context": "Интерфейс ge1 (Внешний)",
        "cmd": "ip address 192.168.0.200/24",
        "task": "Назначение внешнего IP-адреса и маски подсети."
      },
      {
        "context": "Интерфейс ge1 (Внешний)",
        "cmd": "ip nat outside",
        "task": "Объявление интерфейса внешним для трансляции адресов NAT."
      },
      {
        "context": "Интерфейс ge1 (Внешний)",
        "cmd": "exit",
        "task": "Выход из настройки интерфейса ge1."
      },
      {
        "context": "Интерфейс ge2 (Стык с HQ)",
        "cmd": "interface ge2",
        "task": "Переход к настройке логического интерфейса стыка с центральным офисом (HQ)."
      },
      {
        "context": "Интерфейс ge2 (Стык с HQ)",
        "cmd": "ip address 172.16.1.1/28",
        "task": "Назначение IP-адреса шлюза для HQ-RTR."
      },
      {
        "context": "Интерфейс ge2 (Стык с HQ)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "Интерфейс ge2 (Стык с HQ)",
        "cmd": "exit",
        "task": "Выход из настройки интерфейса ge2."
      },
      {
        "context": "Интерфейс ge3 (Стык с BR)",
        "cmd": "interface ge3",
        "task": "Переход к настройке логического интерфейса стыка с филиалом (BR)."
      },
      {
        "context": "Интерфейс ge3 (Стык с BR)",
        "cmd": "ip address 172.16.2.1/28",
        "task": "Назначение IP-адреса шлюза для BR-RTR."
      },
      {
        "context": "Интерфейс ge3 (Стык с BR)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "Интерфейс ge3 (Стык с BR)",
        "cmd": "exit",
        "task": "Выход из настройки интерфейса ge3."
      },
      {
        "context": "Физический порт te0",
        "cmd": "port te0",
        "task": "Переход к физическому порту te0."
      },
      {
        "context": "Физический порт te0",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра для обработки трафика на порту."
      },
      {
        "context": "Физический порт te0",
        "cmd": "encapsulation untagged",
        "task": "Приём и передача нетегированного трафика."
      },
      {
        "context": "Физический порт te0",
        "cmd": "connect ip interface ge1",
        "task": "Привязка логического интерфейса ge1 к физическому порту te0."
      },
      {
        "context": "Физический порт te0",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "Физический порт te0",
        "cmd": "exit",
        "task": "Выход из настройки порта te0."
      },
      {
        "context": "Физический порт te1",
        "cmd": "port te1",
        "task": "Переход к физическому порту te1."
      },
      {
        "context": "Физический порт te1",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра на порту te1."
      },
      {
        "context": "Физический порт te1",
        "cmd": "encapsulation untagged",
        "task": "Работа с нетегированным трафиком."
      },
      {
        "context": "Физический порт te1",
        "cmd": "connect ip interface ge2",
        "task": "Привязка интерфейса ge2 к порту te1."
      },
      {
        "context": "Физический порт te1",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "Физический порт te1",
        "cmd": "exit",
        "task": "Выход из настройки порта te1."
      },
      {
        "context": "Физический порт te2",
        "cmd": "port te2",
        "task": "Переход к физическому порту te2."
      },
      {
        "context": "Физический порт te2",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра на порту te2."
      },
      {
        "context": "Физический порт te2",
        "cmd": "encapsulation untagged",
        "task": "Работа с нетегированным трафиком."
      },
      {
        "context": "Физический порт te2",
        "cmd": "connect ip interface ge3",
        "task": "Привязка интерфейса ge3 к порту te2."
      },
      {
        "context": "Физический порт te2",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "Физический порт te2",
        "cmd": "exit",
        "task": "Выход из настройки порта te2."
      },
      {
        "context": "Маршрутизация",
        "cmd": "ip route 0.0.0.0/0 192.168.0.1",
        "task": "Маршрут по умолчанию в интернет через вышестоящий шлюз."
      },
      {
        "context": "Маршрутизация",
        "cmd": "ip route 10.10.10.0/27 172.16.1.2",
        "task": "Статический обратный маршрут в серверную сеть центра (VLAN 100)."
      },
      {
        "context": "Маршрутизация",
        "cmd": "ip route 10.10.10.32/28 172.16.1.2",
        "task": "Статический обратный маршрут в клиентскую сеть центра (VLAN 200)."
      },
      {
        "context": "Маршрутизация",
        "cmd": "ip route 10.10.10.48/29 172.16.1.2",
        "task": "Статический обратный маршрут в сеть управления центра (VLAN 999)."
      },
      {
        "context": "Маршрутизация",
        "cmd": "ip route 10.20.20.0/27 172.16.2.2",
        "task": "Статический обратный маршрут во внутренние подсети филиала."
      },
      {
        "context": "Настройка NAT",
        "cmd": "ip nat pool HQ_NAT_POOL 10.10.10.0-10.10.10.63",
        "task": "Создание пула внутренних адресов центрального офиса для NAT."
      },
      {
        "context": "Настройка NAT",
        "cmd": "ip nat pool BR_NAT_POOL 10.20.20.0-10.20.20.31",
        "task": "Создание пула внутренних адресов филиала для NAT."
      },
      {
        "context": "Настройка NAT",
        "cmd": "ip nat pool LINK_HQ_POOL 172.16.1.0-172.16.1.15",
        "task": "Создание пула адресов стыковочной сети центра."
      },
      {
        "context": "Настройка NAT",
        "cmd": "ip nat pool LINK_BR_POOL 172.16.2.0-172.16.2.15",
        "task": "Создание пула адресов стыковочной сети филиала."
      },
      {
        "context": "Настройка NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool LINK_HQ_POOL overload interface ge1",
        "task": "Включение трансляции PAT (overload) в интернет для стыковочной сети центра."
      },
      {
        "context": "Настройка NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool LINK_BR_POOL overload interface ge1",
        "task": "Включение трансляции PAT в интернет для стыковочной сети филиала."
      },
      {
        "context": "Настройка NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool HQ_NAT_POOL overload interface ge1",
        "task": "Включение трансляции PAT в интернет для всех подсетей центрального офиса."
      },
      {
        "context": "Настройка NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool BR_NAT_POOL overload interface ge1",
        "task": "Включение трансляции PAT в интернет для всех подсетей филиала."
      },
      {
        "context": "Сохранение",
        "cmd": "end",
        "task": "Выход из режима глобальной конфигурации."
      },
      {
        "context": "Сохранение",
        "cmd": "write memory",
        "task": "Сохранение конфигурации в энергонезависимую память."
      }
    ]
  },
  {
    "id": "block2_hqrtr",
    "title": "2. Маршрутизатор HQ-RTR (ECO2)",
    "subtitle": "VLAN 100/200/999, NAT, GRE-туннель, OSPF с MD5 и DHCP-сервер",
    "commands": [
      {
        "context": "Базовая настройка",
        "cmd": "enable",
        "task": "Вход в привилегированный режим."
      },
      {
        "context": "Базовая настройка",
        "cmd": "configure",
        "task": "Переход в режим глобальной конфигурации."
      },
      {
        "context": "Базовая настройка",
        "cmd": "hostname hq-rtr.au-team.irpo",
        "task": "Задание имени маршрутизатора."
      },
      {
        "context": "Базовая настройка",
        "cmd": "ntp timezone utc+5",
        "task": "Установка часового пояса UTC+5."
      },
      {
        "context": "Учётная запись",
        "cmd": "username net_admin",
        "task": "Создание локальной учётной записи администратора."
      },
      {
        "context": "Учётная запись",
        "cmd": "password P@ssw0rd",
        "task": "Установка пароля для net_admin."
      },
      {
        "context": "Учётная запись",
        "cmd": "role admin",
        "task": "Назначение полных прав администратора."
      },
      {
        "context": "Учётная запись",
        "cmd": "exit",
        "task": "Выход из настройки пользователя."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "interface ge1",
        "task": "Переход к внешнему интерфейсу."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "ip address 172.16.1.2/28",
        "task": "Назначение IP-адреса на стыке с провайдером ISP."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "ip nat outside",
        "task": "Объявление интерфейса внешним для локального NAT."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "no shutdown",
        "task": "Принудительное включение интерфейса."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "exit",
        "task": "Выход из интерфейса ge1."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "interface ge2",
        "task": "Переход к интерфейсу подсети серверов (VLAN 100)."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "ip address 10.10.10.1/27",
        "task": "Назначение IP-адреса шлюза для серверов центра."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "exit",
        "task": "Выход из интерфейса ge2."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "interface ge3",
        "task": "Переход к интерфейсу подсети клиентов (VLAN 200)."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "ip address 10.10.10.33/28",
        "task": "Назначение IP-адреса шлюза для клиентов центра."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "exit",
        "task": "Выход из интерфейса ge3."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "interface ge4",
        "task": "Переход к интерфейсу подсети управления (VLAN 999)."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "ip address 10.10.10.49/29",
        "task": "Назначение IP-адреса шлюза для сети управления."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "Интерфейсы (ge1–ge4)",
        "cmd": "exit",
        "task": "Выход из интерфейса ge4."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "port te0",
        "task": "Переход к физическому внешнему порту te0."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра для нетегированного трафика."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "encapsulation untagged",
        "task": "Приём нетегированных кадров."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "connect ip interface ge1",
        "task": "Привязка интерфейса ge1 к порту te0."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из настройки порта te0."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "port te1",
        "task": "Переход к внутреннему транковому физическому порту te1."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "service-instance 100",
        "task": "Создание экземпляра для обработки VLAN 100."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "encapsulation dot1q 100",
        "task": "Фильтрация кадров с тегом 802.1Q VLAN 100."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "rewrite pop 1",
        "task": "Снятие одного тега VLAN при передаче кадра на внутренний интерфейс."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "connect ip interface ge2",
        "task": "Привязка VLAN 100 к интерфейсу ge2."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 100."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "service-instance 200",
        "task": "Создание экземпляра для обработки VLAN 200."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "encapsulation dot1q 200",
        "task": "Фильтрация кадров с тегом 802.1Q VLAN 200."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "rewrite pop 1",
        "task": "Снятие тега VLAN 200."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "connect ip interface ge3",
        "task": "Привязка VLAN 200 к интерфейсу ge3."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 200."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "service-instance 999",
        "task": "Создание экземпляра для обработки VLAN 999."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "encapsulation dot1q 999",
        "task": "Фильтрация кадров с тегом 802.1Q VLAN 999."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "rewrite pop 1",
        "task": "Снятие тега VLAN 999."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "connect ip interface ge4",
        "task": "Привязка VLAN 999 к интерфейсу ge4."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 999."
      },
      {
        "context": "Порты и VLAN (te0, te1)",
        "cmd": "exit",
        "task": "Выход из настройки порта te1."
      },
      {
        "context": "Маршрут и NAT",
        "cmd": "ip route 0.0.0.0/0 172.16.1.1",
        "task": "Маршрут по умолчанию через провайдера ISP."
      },
      {
        "context": "Маршрут и NAT",
        "cmd": "ip nat pool HQ_LOCAL_NAT 10.10.10.0-10.10.10.63",
        "task": "Пул внутренних адресов центра для локального NAT."
      },
      {
        "context": "Маршрут и NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool HQ_LOCAL_NAT overload interface ge1",
        "task": "Включение трансляции NAT при выходе трафика через внешний интерфейс ge1."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "interface tunnel.1",
        "task": "Создание виртуального туннельного интерфейса GRE."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip address 10.10.10.161/30",
        "task": "Назначение туннельного IP-адреса со стороны центра."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip tunnel 172.16.1.2 172.16.2.2 mode gre",
        "task": "Указание конечных точек GRE-туннеля (от внешнего IP центра до внешнего IP филиала)."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "no shutdown",
        "task": "Включение туннельного интерфейса."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из настройки tunnel.1."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "interface tunnel.1",
        "task": "Повторный вход в интерфейс tunnel.1 для настройки OSPF."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip ospf 1 area 0.0.0.0",
        "task": "Включение анонсирования туннеля в нулевой области OSPFv2."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip ospf authentication message-digest",
        "task": "Включение криптографической MD5-аутентификации OSPF в туннеле."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip ospf message-digest-key 1 md5 P@ssw0rd",
        "task": "Установка ключа №1 и пароля для MD5-проверки соседей OSPF."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из tunnel.1."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "interface ge2",
        "task": "Переход к интерфейсу серверной сети."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip ospf 1 area 0.0.0.0",
        "task": "Добавление сети 10.10.10.0/27 в область OSPF 0.0.0.0."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из ge2."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "interface ge3",
        "task": "Переход к интерфейсу клиентской сети."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip ospf 1 area 0.0.0.0",
        "task": "Добавление сети 10.10.10.32/28 в область OSPF 0.0.0.0."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из ge3."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "ip pool CLI_POOL",
        "task": "Создание пула адресов для встроенного DHCP-сервера."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "range 10.10.10.34-10.10.10.46",
        "task": "Указание диапазона выдачи IP-адресов клиентам VLAN 200."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "exit",
        "task": "Выход из настройки пула."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "dhcp-server 1",
        "task": "Создание экземпляра DHCP-сервера №1."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "pool CLI_POOL 1",
        "task": "Привязка созданного пула адресов к DHCP-серверу."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "gateway 10.10.10.33",
        "task": "Передача клиентам адреса шлюза по умолчанию."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "mask 255.255.255.240",
        "task": "Передача клиентам маски подсети /28."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "dns 10.10.10.2",
        "task": "Передача клиентам адреса локального DNS-сервера HQ-SRV."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "domain-name au-team.irpo",
        "task": "Передача клиентам суффикса локального домена."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "exit",
        "task": "Выход из настройки dhcp-server 1."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "interface ge3",
        "task": "Переход к клиентскому интерфейсу VLAN 200."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "dhcp-server 1",
        "task": "Активация DHCP-сервера на интерфейсе ge3."
      },
      {
        "context": "DHCP-сервер",
        "cmd": "exit",
        "task": "Выход из ge3."
      },
      {
        "context": "Сохранение",
        "cmd": "end",
        "task": "Выход из режима конфигурации."
      },
      {
        "context": "Сохранение",
        "cmd": "write memory",
        "task": "Сохранение настроек в память."
      }
    ]
  },
  {
    "id": "block3_brrtr",
    "title": "3. Маршрутизатор BR-RTR (ECO3)",
    "subtitle": "Стык с ISP и BR-FW, NAT, GRE-туннель и OSPF с MD5",
    "commands": [
      {
        "context": "Базовая настройка",
        "cmd": "enable",
        "task": "Вход в привилегированный режим."
      },
      {
        "context": "Базовая настройка",
        "cmd": "configure",
        "task": "Переход в режим глобальной конфигурации."
      },
      {
        "context": "Базовая настройка",
        "cmd": "hostname br-rtr.au-team.irpo",
        "task": "Задание имени маршрутизатора филиала."
      },
      {
        "context": "Базовая настройка",
        "cmd": "ntp timezone utc+5",
        "task": "Установка часового пояса UTC+5."
      },
      {
        "context": "Учётная запись",
        "cmd": "username net_admin",
        "task": "Создание учётной записи администратора."
      },
      {
        "context": "Учётная запись",
        "cmd": "password P@ssw0rd",
        "task": "Установка пароля."
      },
      {
        "context": "Учётная запись",
        "cmd": "role admin",
        "task": "Назначение прав администратора."
      },
      {
        "context": "Учётная запись",
        "cmd": "exit",
        "task": "Выход из настройки пользователя."
      },
      {
        "context": "Интерфейсы (ge1, ge2)",
        "cmd": "interface ge1",
        "task": "Переход к внешнему интерфейсу."
      },
      {
        "context": "Интерфейсы (ge1, ge2)",
        "cmd": "ip address 172.16.2.2/28",
        "task": "Назначение IP-адреса на стыке с провайдером ISP."
      },
      {
        "context": "Интерфейсы (ge1, ge2)",
        "cmd": "ip nat outside",
        "task": "Объявление интерфейса внешним для NAT."
      },
      {
        "context": "Интерфейсы (ge1, ge2)",
        "cmd": "exit",
        "task": "Выход из ge1."
      },
      {
        "context": "Интерфейсы (ge1, ge2)",
        "cmd": "interface ge2",
        "task": "Переход к внутреннему интерфейсу стыка с межсетевым экраном BR-FW."
      },
      {
        "context": "Интерфейсы (ge1, ge2)",
        "cmd": "ip address 10.20.20.1/30",
        "task": "Назначение IP-адреса на стыке с BR-FW."
      },
      {
        "context": "Интерфейсы (ge1, ge2)",
        "cmd": "ip nat inside",
        "task": "Объявление интерфейса внутренним для NAT."
      },
      {
        "context": "Интерфейсы (ge1, ge2)",
        "cmd": "exit",
        "task": "Выход из ge2."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "port te0",
        "task": "Переход к физическому порту te0."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "encapsulation untagged",
        "task": "Приём нетегированных кадров."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "connect ip interface ge1",
        "task": "Привязка ge1 к порту te0."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "exit",
        "task": "Выход из порта te0."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "port te1",
        "task": "Переход к физическому порту te1."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "service-instance 1",
        "task": "Создание сервисного экземпляра."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "encapsulation untagged",
        "task": "Приём нетегированных кадров."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "connect ip interface ge2",
        "task": "Привязка ge2 к порту te1."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "exit",
        "task": "Выход из service-instance 1."
      },
      {
        "context": "Физические порты (te0, te1)",
        "cmd": "exit",
        "task": "Выход из порта te1."
      },
      {
        "context": "Маршрут и NAT",
        "cmd": "ip route 0.0.0.0/0 172.16.2.1",
        "task": "Маршрут по умолчанию в интернет через ISP."
      },
      {
        "context": "Маршрут и NAT",
        "cmd": "ip nat pool BR_LOCAL_NAT 10.20.20.0-10.20.20.31",
        "task": "Пул внутренних адресов филиала для локального NAT."
      },
      {
        "context": "Маршрут и NAT",
        "cmd": "ip nat source dynamic inside-to-outside pool BR_LOCAL_NAT overload interface ge1",
        "task": "Включение трансляции NAT при выходе трафика через внешний интерфейс ge1."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "interface tunnel.1",
        "task": "Создание зеркального GRE-туннеля."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip address 10.10.10.162/30",
        "task": "Назначение туннельного IP-адреса со стороны филиала."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip tunnel 172.16.2.2 172.16.1.2 mode gre",
        "task": "Указание конечных точек GRE-туннеля (от внешнего IP филиала до внешнего IP центра)."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из настройки tunnel.1."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "interface tunnel.1",
        "task": "Вход в tunnel.1 для настройки OSPF."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip ospf 1 area 0.0.0.0",
        "task": "Включение туннеля в нулевую область OSPF."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip ospf authentication message-digest",
        "task": "Включение MD5-аутентификации OSPF."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip ospf message-digest-key 1 md5 P@ssw0rd",
        "task": "Установка ключа №1 и пароля MD5 (должен совпадать с HQ-RTR)."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из tunnel.1."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "interface ge2",
        "task": "Переход к интерфейсу стыка с BR-FW."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "ip ospf 1 area 0.0.0.0",
        "task": "Включение OSPF на стыке с межсетевым экраном для получения маршрутов филиала."
      },
      {
        "context": "GRE-туннель и OSPF",
        "cmd": "exit",
        "task": "Выход из ge2."
      },
      {
        "context": "Сохранение",
        "cmd": "end",
        "task": "Выход из режима конфигурации."
      },
      {
        "context": "Сохранение",
        "cmd": "write memory",
        "task": "Сохранение настроек в память."
      }
    ]
  },
  {
    "id": "block4_brfw",
    "title": "4. Межсетевой экран BR-FW",
    "subtitle": "Маршрутизация IPv4, безопасность SSH, BIRD2 (OSPF) и DNS",
    "commands": [
      {
        "context": "Система и сеть",
        "cmd": "sudo -i",
        "task": "Переход в режим суперпользователя root."
      },
      {
        "context": "Система и сеть",
        "cmd": "hostnamectl set-hostname br-fw.au-team.irpo",
        "task": "Установка сетевого имени машины."
      },
      {
        "context": "Система и сеть",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg",
        "task": "Установка системного часового пояса."
      },
      {
        "context": "Система и сеть",
        "cmd": "auto eth0\niface eth0 inet static\naddress 10.20.20.2\nnetmask 255.255.255.252\ngateway 10.20.20.1\ndns-nameservers 8.8.8.8 77.88.8.8\nauto eth1\niface eth1 inet static\naddress 10.20.20.17\nnetmask 255.255.255.240",
        "task": "Вписать в nano /etc/network/interfaces настройки внешнего (eth0) и внутреннего (eth1) интерфейсов."
      },
      {
        "context": "Система и сеть",
        "cmd": "echo \"nameserver 8.8.8.8\" > /etc/resolv.conf",
        "task": "Временное указание публичного DNS для скачивания пакетов."
      },
      {
        "context": "Система и сеть",
        "cmd": "systemctl restart networking",
        "task": "Применение сетевых настроек."
      },
      {
        "context": "Система и сеть",
        "cmd": "echo \"net.ipv4.ip_forward=1\" >> /etc/sysctl.conf && sysctl -p",
        "task": "Включение маршрутизации транзитных IPv4-пакетов между сетевыми картами."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "useradd -u 2027 -m -s /bin/bash sshuser",
        "task": "Создание пользователя sshuser с UID 2027 и домашним каталогом."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "echo \"sshuser:P@ssw0rd\" | chpasswd",
        "task": "Установка пароля для sshuser."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "echo \"sshuser ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/sshuser && chmod 0440 /etc/sudoers.d/sshuser",
        "task": "Выдача пользователю sshuser полных прав sudo без запроса пароля."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "echo \"Authorized access only\" > /etc/ssh/banner",
        "task": "Создание файла с приветственным баннером при входе по SSH."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "sed -i -e '/^Port/d' -e '/^PermitRootLogin/d' -e '/^AllowUsers/d' -e '/^MaxAuthTries/d' -e '/^Banner/d' /etc/ssh/sshd_config",
        "task": "Удаление старых параметров из конфига SSH-сервера."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "printf \"\\nPort 2027\\nPermitRootLogin no\\nAllowUsers sshuser\\nMaxAuthTries 2\\nBanner /etc/ssh/banner\\n\" >> /etc/ssh/sshd_config",
        "task": "Перевод SSH на порт 2027, запрет входа root, ограничение попыток входа до 2 и подключение баннера."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "systemctl restart ssh",
        "task": "Перезапуск службы SSH с новыми параметрами безопасности."
      },
      {
        "context": "Маршрутизация BIRD2",
        "cmd": "apt-get update && apt-get install -y bird2",
        "task": "Установка демона динамической маршрутизации BIRD2 (после раскомментирования репозиториев)."
      },
      {
        "context": "Маршрутизация BIRD2",
        "cmd": "router id 10.20.20.2;\nprotocol device { scan time 10; }\nprotocol kernel { ipv4 { import all; export all; }; }\nprotocol ospf v2 MyOSPF {\nipv4 { import all; export all; };\narea 0.0.0.0 {\ninterface \"eth0\" { type broadcast; hello 10; dead 40; };\ninterface \"eth1\" { stub; };\n};\n}",
        "task": "Очистить (> /etc/bird/bird.conf) и вписать в nano /etc/bird/bird.conf конфигурацию OSPF v2."
      },
      {
        "context": "Маршрутизация BIRD2",
        "cmd": "systemctl enable --now bird && systemctl restart bird",
        "task": "Включение автозагрузки и запуск службы динамической маршрутизации BIRD."
      },
      {
        "context": "Локальный DNS",
        "cmd": "sed -i 's/8.8.8.8 77.88.8.8/10.10.10.2/g' /etc/network/interfaces",
        "task": "Замена внешних DNS-серверов на локальный DNS центрального офиса HQ-SRV."
      },
      {
        "context": "Локальный DNS",
        "cmd": "echo \"nameserver 10.10.10.2\" > /etc/resolv.conf && systemctl restart networking",
        "task": "Применение локального DNS-сервера."
      }
    ]
  },
  {
    "id": "block5_hqsrv",
    "title": "5. Сервер HQ-SRV (VLAN 100)",
    "subtitle": "Настройка сети, SSH на порту 2027 и DNS-сервер BIND9 (прямая/обратная зоны)",
    "commands": [
      {
        "context": "Система и сеть",
        "cmd": "sudo -i",
        "task": "Переход в режим суперпользователя."
      },
      {
        "context": "Система и сеть",
        "cmd": "hostnamectl set-hostname hq-srv.au-team.irpo",
        "task": "Задание полного имени сервера."
      },
      {
        "context": "Система и сеть",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg",
        "task": "Установка часового пояса."
      },
      {
        "context": "Система и сеть",
        "cmd": "auto eth0\niface eth0 inet static\naddress 10.10.10.2\nnetmask 255.255.255.224\ngateway 10.10.10.1\ndns-nameservers 8.8.8.8 77.88.8.8",
        "task": "Вписать в nano /etc/network/interfaces статическую настройку интерфейса eth0."
      },
      {
        "context": "Система и сеть",
        "cmd": "echo \"nameserver 8.8.8.8\" > /etc/resolv.conf && systemctl restart networking",
        "task": "Применение сети с временным доступом к внешнему DNS."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "useradd -u 2027 -m -s /bin/bash sshuser && echo \"sshuser:P@ssw0rd\" | chpasswd",
        "task": "Создание пользователя sshuser (UID 2027) и установка пароля."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "echo \"sshuser ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/sshuser && chmod 0440 /etc/sudoers.d/sshuser",
        "task": "Выдача прав sudo без пароля."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "echo \"Authorized access only\" > /etc/ssh/banner",
        "task": "Создание текста баннера SSH."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "sed -i -e '/^Port/d' -e '/^PermitRootLogin/d' -e '/^AllowUsers/d' -e '/^MaxAuthTries/d' -e '/^Banner/d' /etc/ssh/sshd_config",
        "task": "Очистка старых директив SSH."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "printf \"\\nPort 2027\\nPermitRootLogin no\\nAllowUsers sshuser\\nMaxAuthTries 2\\nBanner /etc/ssh/banner\\n\" >> /etc/ssh/sshd_config",
        "task": "Настройка порта 2027, запрета root, лимита попыток и баннера."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "systemctl restart ssh",
        "task": "Перезапуск SSH-сервера."
      },
      {
        "context": "DNS-сервер BIND9",
        "cmd": "apt-get update && apt-get install -y bind9 bind9utils dnsutils",
        "task": "Установка DNS-сервера BIND9 и утилит проверки."
      },
      {
        "context": "DNS-сервер BIND9",
        "cmd": "options {\ndirectory \"/var/cache/bind\";\nforwarders { 77.88.8.7; 77.88.8.3; };\nallow-query { any; };\nallow-recursion { any; };\ndnssec-validation no;\nlisten-on-v6 { any; };\n};",
        "task": "Вписать в nano /etc/bind/named.conf.options настройку пересылки внешних DNS-запросов и рекурсии."
      },
      {
        "context": "DNS-сервер BIND9",
        "cmd": "zone \"au-team.irpo\" { type master; file \"/etc/bind/db.au-team.irpo\"; };\nzone \"10.in-addr.arpa\" { type master; file \"/etc/bind/db.10\"; };",
        "task": "Добавить в конец nano /etc/bind/named.conf.local объявление прямой и обратной локальных зон DNS."
      },
      {
        "context": "DNS-сервер BIND9",
        "cmd": "$TTL 86400\n@ IN SOA ns.au-team.irpo. root.au-team.irpo. ( 2026112001 3600 1800 604800 86400 )\n@ IN NS ns.au-team.irpo.\nns IN A 10.10.10.2\nhq-srv IN A 10.10.10.2\nhq-rtr IN A 10.10.10.1\nhq-cli IN A 10.10.10.34\nbr-rtr IN A 10.20.20.1\nbr-fw IN A 10.20.20.2\nbr-srv IN A 10.20.20.18",
        "task": "Создать файл прямой зоны nano /etc/bind/db.au-team.irpo (A-записи)."
      },
      {
        "context": "DNS-сервер BIND9",
        "cmd": "$TTL 86400\n@ IN SOA ns.au-team.irpo. root.au-team.irpo. ( 2026112001 3600 1800 604800 86400 )\n@ IN NS ns.au-team.irpo.\n2.10.10 IN PTR hq-srv.au-team.irpo.\n1.10.10 IN PTR hq-rtr.au-team.irpo.\n34.10.10 IN PTR hq-cli.au-team.irpo.\n1.20.20 IN PTR br-rtr.au-team.irpo.\n2.20.20 IN PTR br-fw.au-team.irpo.\n18.20.20 IN PTR br-srv.au-team.irpo.",
        "task": "Создать файл обратной зоны nano /etc/bind/db.10 (PTR-записи)."
      },
      {
        "context": "DNS-сервер BIND9",
        "cmd": "named-checkconf && named-checkzone au-team.irpo /etc/bind/db.au-team.irpo && named-checkzone 10.in-addr.arpa /etc/bind/db.10",
        "task": "Проверка синтаксиса конфигов и файлов прямой и обратной зон DNS."
      },
      {
        "context": "DNS-сервер BIND9",
        "cmd": "sed -i 's/8.8.8.8 77.88.8.8/10.10.10.2/g' /etc/network/interfaces",
        "task": "Перевод сервера на использование собственного DNS."
      },
      {
        "context": "DNS-сервер BIND9",
        "cmd": "echo \"nameserver 10.10.10.2\" > /etc/resolv.conf && systemctl enable --now bind9 && systemctl restart bind9 && systemctl restart networking",
        "task": "Запуск службы BIND9 и перезапуск сети."
      }
    ]
  },
  {
    "id": "block6_brsrv",
    "title": "6. Сервер филиала BR-SRV",
    "subtitle": "Статический IP, локальный DNS и защита SSH",
    "commands": [
      {
        "context": "Система и сеть",
        "cmd": "sudo -i",
        "task": "Переход в режим суперпользователя."
      },
      {
        "context": "Система и сеть",
        "cmd": "hostnamectl set-hostname br-srv.au-team.irpo",
        "task": "Задание сетевого имени сервера филиала."
      },
      {
        "context": "Система и сеть",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg",
        "task": "Установка часового пояса."
      },
      {
        "context": "Система и сеть",
        "cmd": "auto eth0\niface eth0 inet static\naddress 10.20.20.18\nnetmask 255.255.255.240\ngateway 10.20.20.17\ndns-nameservers 10.10.10.2",
        "task": "Вписать в nano /etc/network/interfaces статическую настройку интерфейса eth0."
      },
      {
        "context": "Система и сеть",
        "cmd": "echo \"nameserver 10.10.10.2\" > /etc/resolv.conf && systemctl restart networking",
        "task": "Применение сетевых настроек и локального DNS."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "useradd -u 2027 -m -s /bin/bash sshuser && echo \"sshuser:P@ssw0rd\" | chpasswd",
        "task": "Создание пользователя sshuser с UID 2027 и паролем."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "echo \"sshuser ALL=(ALL) NOPASSWD: ALL\" > /etc/sudoers.d/sshuser && chmod 0440 /etc/sudoers.d/sshuser",
        "task": "Настройка беспарольного sudo."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "echo \"Authorized access only\" > /etc/ssh/banner",
        "task": "Создание файла баннера SSH."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "sed -i -e '/^Port/d' -e '/^PermitRootLogin/d' -e '/^AllowUsers/d' -e '/^MaxAuthTries/d' -e '/^Banner/d' /etc/ssh/sshd_config",
        "task": "Удаление старых строк из конфига SSH."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "printf \"\\nPort 2027\\nPermitRootLogin no\\nAllowUsers sshuser\\nMaxAuthTries 2\\nBanner /etc/ssh/banner\\n\" >> /etc/ssh/sshd_config",
        "task": "Настройка порта 2027, запрета входа root, максимума 2 попыток и баннера."
      },
      {
        "context": "Пользователи и SSH",
        "cmd": "systemctl restart ssh",
        "task": "Перезапуск службы SSH."
      }
    ]
  },
  {
    "id": "block7_hqcli",
    "title": "7. Клиент HQ-CLI (VLAN 200)",
    "subtitle": "Получение адреса по DHCP, проверка связи и DNS",
    "commands": [
      {
        "context": "Базовая настройка и DHCP",
        "cmd": "sudo -i",
        "task": "Переход в режим суперпользователя."
      },
      {
        "context": "Базовая настройка и DHCP",
        "cmd": "hostnamectl set-hostname hq-cli.au-team.irpo",
        "task": "Задание сетевого имени клиента."
      },
      {
        "context": "Базовая настройка и DHCP",
        "cmd": "timedatectl set-timezone Asia/Yekaterinburg",
        "task": "Установка часового пояса."
      },
      {
        "context": "Базовая настройка и DHCP",
        "cmd": "auto eth0\niface eth0 inet dhcp",
        "task": "Вписать в nano /etc/network/interfaces автоматическое получение адреса по DHCP."
      },
      {
        "context": "Базовая настройка и DHCP",
        "cmd": "systemctl restart networking",
        "task": "Применение настроек DHCP."
      },
      {
        "context": "Проверка связи",
        "cmd": "ip a show eth0",
        "task": "Проверка полученного по DHCP IP-адреса (10.10.10.34/28)."
      },
      {
        "context": "Проверка связи",
        "cmd": "ping -c 3 br-srv.au-team.irpo",
        "task": "Проверка сквозной связи с сервером филиала по доменному имени."
      },
      {
        "context": "Проверка связи",
        "cmd": "nslookup ya.ru",
        "task": "Проверка разрешения внешних имён через DNS-сервер HQ-SRV."
      }
    ]
  }
];
