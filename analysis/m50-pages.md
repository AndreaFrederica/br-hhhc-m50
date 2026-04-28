# M50 页面分析结果

- generatedAt: 2026-04-28T10:18:19.480Z
- baseUrl: http://192.168.0.8
- menuTargetCount: 115
- totalPages: 288
- remainingQueue: 0

## /home.asp

- title: H3C M50 系统管理
- frames: 6
- forms: 0
- links: 0
- asp refs: 20
- goform refs: 0
- frame srcs: (empty), /title.asp, /menu_admin.asp, /maintain_navigation.asp, /bottom.asp, (empty)
- preview: (empty)

## /menu_admin.asp

- title: (empty)
- frames: 0
- forms: 1
- links: 1
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var dialSwitchStatus = 2; var isOptimizeSupport = 1; document.write('<li class="level1"><a href="#" name=arrNavigation>系统导航</a></li>'); //document.write('<li class="level1"><a href="#" name=arrQuickconf>快速设置</a></li>'); document.write('<li class="level1"><a href="#" name=arrMaintain>系统监控</a>'); document.write('<ul class="level2" >'); document.write('<li><a href="#" name=arrMaintain >运行信息</a></li>'); document.write('<li><a href="#" name=arrLog >系统日志</a></li>'); if (2 != dialSwitchStatus) { document.write('<li><a href="#" name=arrStat>流量监控</a></li>'); document.write('<li><a href="#" name=arrDiag

## /title.asp

- title: Title
- frames: 0
- forms: 0
- links: 1
- asp refs: 0
- goform refs: 0
- preview: H3C M50 路由器

## /bottom.asp

- title: Advanced Status
- frames: 0
- forms: 0
- links: 0
- asp refs: 0
- goform refs: 0
- preview: Copyright (c) 2019-2021 新华三智能终端有限公司 版权所有，保留一切权利。

## /maintain_navigation.asp

- title: Advanced Status
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 2
- form actions: /goform/aspForm?type=fireware
- goform refs: /goform/aspForm, /goform/aspForm?type=fireware
- preview: 本页将为你提供简单的步骤来配置您的网络设备... display_basic(); if (isOptimizeSupport == true) { display_optimize(); } else { display_stauts(); } if (isOptimizeSupport == true) { display_stauts(); } else { if (2 != dialSwitchStatus) { display_security(); } } if (isOptimizeSupport == true) { if (2 != dialSwitchStatus) { display_security(); } }

## /accountchange_basic_set.asp

- error: Request failed with status code 400

## /acl_appctrl_other.asp?refresh=yes

- error: Request failed with status code 400

## /acl_ipmac_filter.asp

- title: IPMAC过滤
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: IPMAC过滤 仅允许DHCP服务器分配的客户端访问外网 仅允许ARP静态绑定的客户端访问外网

## /acl_mac_filter.asp?refresh=yes

- title: ACL MAC
- frames: 2
- forms: 1
- links: 0
- asp refs: 7
- goform refs: 1
- frame srcs: /arp_tmp.asp, /acl_mac_filter_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; MAC地址过滤表 启用MAC地址过滤功能 仅允许MAC地址列表中的MAC访问外网 仅禁止MAC地址列表中的MAC访问外网 关键字: MAC地址 描述 var htmlboby="<tr>"; htmlboby+="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby+="<td width=10>&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="</td>"; htmlboby+="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby+="</iframe>"; htmlboby+="<td width=500 covalign=top>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby+

## /acl_privilege.asp

- error: Request failed with status code 400

## /acl_service_type.asp?refresh=yes

- title: 服务类型管理
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /acl_service_type_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 服务类型 var htmlboby="<tr>"; htmlboby+="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=nowait value=1>"; htmlboby+="<input type=hidden name=GO value='2;acl_service_type.asp'>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0></iframe>"; htmlboby+="<td width=450 valign=top>"; htmlboby+="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; htmlboby+="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; htmlboby+="<tr class=spaceLin

## /act_policy.asp

- title: 行为策略管理
- frames: 1
- forms: 1
- links: 0
- asp refs: 7
- goform refs: 1
- frame srcs: /act_policy_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; 上网行为策略管理 var htmlboby="<tr>"; //htmlboby+="<BODY1 bgcolor=#FFFFFF leftMargin=0 topMargin=0 MARGINWIDTH=0 MARGINHEIGHT=0 BORDER=0 onLoad=init(document.frmSetup);>"; htmlboby+="<form name=frmSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby+="<td width=10>&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="</td>"; htmlboby+="<iframe name="+"hf"+" src='arp_tmp.asp' width=0 height=0>"; htmlboby+="</iframe>"; htmlboby+="<div>"; htmlboby+="&nbsp;&nbsp;&nbsp;<input 

## /act_policy_status.asp

- title: 用户管理
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- frame srcs: /act_policy_status_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; 行为策略信息列表 关键字: 用户组 IP或MAC地址 第 1 页/共 1 页 共 0 条记录 每页 行

## /act_time.asp

- title: 时间组管理
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /act_time_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; 时间段管理 var htmlboby="<tr>"; htmlboby+="<form name=frmSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby+="<td width=30 valign=top>&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="</TD>"; htmlboby+="<iframe name='hf' src="+"act_time_list_cfg.asp"+" width=0 height=0>"; htmlboby+="</iframe>"; htmlboby+="<td width=550 valign=top align=left>"; htmlboby+="<TABLE width=100% cellSpacing=0 cellPadding=2 border=0>"; htmlboby+="<TR ><TD width=120 class=nameTextCell>时间段

## /act_user.asp

- title: 用户组管理
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /act_user_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; 用户管理 var htmlboby="<tr>"; htmlboby+="<form name=frmSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby+="<td width=30 valign=top>&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="</TD>"; htmlboby+="<iframe name='hf' src="+"act_user_list_cfg.asp"+" width=0 height=0>"; htmlboby+="</iframe>"; htmlboby+="<td width=550 valign=top>"; htmlboby+="<TABLE width=100% cellSpacing=0 cellPadding=2 border=0>"; htmlboby+="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; 

## /address_manage.asp

- title: LAN Settings - DHCP Clients
- frames: 0
- forms: 2
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm, /goform/aspForm
- goform refs: /goform/aspForm
- preview: AP管理地址设置 AP管理地址： AP管理子网掩码： AP管理地址池设置 地址池起始地址： 地址池结束地址： 地址租约： 分钟(范围:4~11520, 缺省值:4) 注意：AP管理地址和地址池必须在同一网段!

## /ap_config_manage.asp

- title: IPSec INTERFACE
- frames: 1
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: /ap_info_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: AP信息列表 按关键字过滤： MAC地址 配置模板 备注信息 关键字： 第 1 页/共 1 页 共 0 条记录 每页 行

## /ap_manage_set.asp

- title: AP管理设置
- frames: 0
- forms: 1
- links: 1
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: AP管理设置 该页面提供是否开启管理AP功能的配置，默认启用；如果启用管理AP功能，需要设置管理VLAN，默认VLAN1。 AP管理功能: 禁用 启用 AP管理使用VLAN: 注意： 当选择了AP管理使用的VLAN后，需要去接口管理->VLAN设置->Trunk口设置页面对VLAN进行设置。

## /ap_online_manage.asp

- title: AP Online Management
- frames: 1
- forms: 1
- links: 0
- asp refs: 5
- goform refs: 1
- frame srcs: /ap_online_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; AP统计信息 设备最大支持AP数量：document.write(ac_support_panel_ap_max_num);； 当前已接入AP数量：document.write(count_panel_ap_num()); 在线AP列表 在线AP列表中，红色条目指表项异常，如：检测到AP的状态显示为版本升级异常或配置同步异常。当需要重新发起版本升级或配置同步时，需选择该AP并点击‹版本升级›按钮或‹配置同步›按钮。 按关键字过滤： AP型号 IP地址 AP版本号 MAC 状态 配置模板 信道 5G信道 AP客户端数量 备注 关键字： 自动刷新(秒)： 禁止 5 10 15 20 25 30 35 40 45 50 55 60 第 1 页/共 1 页 共 0 条记录 每页 行

## /ap_optimize_manage.asp

- title: AP Online Management
- frames: 1
- forms: 1
- links: 1
- asp refs: 5
- goform refs: 1
- frame srcs: /ap_optimize_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; AP统计信息 设备最大支持AP数量：document.write(ac_support_panel_ap_max_num);； 当前已接入AP数量：document.write(count_panel_ap_num()); 在线AP列表 ‹一键部署›:自动部署全部在线AP的信道 ‹一键优化›:AP网络差时，点击"一键优化"按钮优化选中AP的网络 ‹网络分析›:分析AP当前网络状况 <点此观看在线视频教程> 按关键字过滤： AP型号 IP地址 MAC 状态 2.4信道 5G信道 备注 关键字： 自动刷新(秒)： 禁止 5 10 15 20 25 30 35 40 45 50 55 60 第 1 页/共 1 页 共 0 条记录 每页 行 progress_check();

## /ap_password_manage.asp

- title: Welcome - Password
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: AP密码管理 本页面可以设置AP设备密码，可以选择AP与无线管理器密码一致或者手动设置AP密码。 启用AP密码设置功能 AP与无线管理器密码一致 手动设置AP密码

## /ap_version_set.asp

- title: 版本管理设置
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: AP升级设置 当AP的版本高于管理器上保存的AP版本时，通过此开关，可以强制AP的版本和管理器上保存的AP版本保持一致。 强制AP与管理器上的AP版本一致

## /app_alg.asp

- title: URLFilter
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: ALG 应用 ALG（Application Level Gateway，应用层网关）主要完成对应用层报文的处理。通常情况下，NAT只对报文头中的IP地址和端口信息进行转换，不对应用层数据载荷中的字段进行分析。然而一些特殊协议，它们报文的数据载荷中可能包含IP地址或端口信息，这些内容不能被NAT进行有效的转换，这就需要ALG来完成载荷字段信息的转换，以保证后续数据连接的正确建立。 启用SIP 启用H323 启用FTP 启用TFTP 启用MMS 启用RTSP

## /app_ddns.asp

- title: WAN_link_speed
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: 动态域名配置 如果您在网站上申请的主机名为xxxx，那么请在下面“注册的主机名”输入框中配置“主机名＋域名”的格式，例如配置xxxx.3322.org。刷新页面可查看注册状态。

## /app_port_trigger.asp?refresh=yes

- title: Port TRIGER
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /app_trigger_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 端口触发列表 var htmlboby=""; htmlboby +="<tr>"; htmlboby +="<form name=frmSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby +="<td width=30 valign=top>&nbsp;"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="</TD>"; htmlboby +="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby +="</iframe>"; htmlboby +="<td width=500 valign=top>"; htmlboby +="<TABLE width=100% cellSpacing=0 cellPadding=2 border=0>"; htmlboby +="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; htmlbob

## /app_upnp.asp

- title: SECURITY_upnp
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: UPnP设置 UPnP（Universal Plug and Play)通用即插即用，是针对设备彼此间的通讯而制定的一组协议的统称。本设备作为UPnP网关，主要功能是完成端口自动映射，设备启用UPnP后，可以为支持UPnP的应用程序自动添加端口映射，加速点对点的传输，还可以解决一些传统业务（比如，MSN）不能穿越NAT的问题。但开启该功能同样会为支持UPnP功能的非法软件建立映射，存在安全隐患。 通过UPnP实现端口自动映射需要满足三个条件：1.本设备必须启用UPnP功能；2.内网主机的操作系统必须支持并开启UPnP服务；3.应用程序必须支持并开启UPnP功能。 启用UPnP功能

## /app_vServers.asp?refresh=yes

- title: Virtual Servers
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /app_vServers_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: DMZ(非管制区) 当一个外来的数据包没有重定向到任何虚拟服务器的时候，那么该数据包将被： 丢弃 重定向到DMZ主机，IP地址为： 虚拟服务器列表 var htmlboby="<tr>"; htmlboby +="<form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby +="<td width=30 valign=top>&nbsp;"; htmlboby +="<input type=hidden name=LANIP>"; htmlboby +="<input type=hidden name=LANMASK>"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="</TD>"; htmlboby +="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby +="</iframe>"; htmlboby +="<td width=500 valign=top>"

## /arp.asp?refresh=yes

- title: ARP
- frames: 2
- forms: 1
- links: 0
- asp refs: 6
- goform refs: 1
- frame srcs: /arp_tmp.asp, /arp_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 对DHCP分配的地址进行ARP保护(动态绑定) 对DHCP分配的地址进行ARP保护(动态绑定) ARP绑定表 ARP静态绑定功能一般用于静态设置IP环境下的ARP攻击防护，在这种环境下，建议您绑定内网所有的主机。 var htmlboby="<tr>"; htmlboby+="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>" htmlboby+="<td width=10>" htmlboby+="<input type=hidden name=LANIP>" htmlboby+="<input type=hidden name=LANMASK>" htmlboby+="<input type=hidden name=CMD>" htmlboby+="<input type=hidden name=GO>" htmlboby+="<input type=hidden name=param> " htmlboby+="</td>" htmlboby+="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0>" htmlboby+="</iframe>" htmlboby+= "<TABLE cellSpacing=0 cell

## /arp_search.asp

- title: ARP
- frames: 2
- forms: 1
- links: 0
- asp refs: 5
- goform refs: 1
- frame srcs: /arp_tmp.asp, /arp_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: ARP检测 ARP检测可以帮您搜索到当前网段内所有在线的主机，同时系统还会检查是否与已存在的ARP表项有冲突。蓝色条目指表项未绑定；红色条目指表项异常，如：检测到不止一台设备回应了报文或者与静态绑定的有冲突。 扫描网段： 地址范围： － var inputhtml="<INPUT type=button name=op_selctall id=op_selctall class=button value=全选 onClick=selectall()>"; inputhtml+="<INPUT type=button name=op_bind id=op_bind class=middlebutton value=静态绑定 disabled onClick=bindThem()>"; inputhtml+="<INPUT type=button name=op_del id=op_del class=middlebutton value=清除结果 onClick=deleteThem()>"; document.write(inputhtml); document.close(); 关键字: IP地址 MAC地址 状态 document.write("<iframe name='arp_search_frame' id='arp_search_frame' src='arp_sear

## /config_manage.asp

- title: IPSec INTERFACE
- frames: 1
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: /ap_config_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: AP配置模板列表 按关键字过滤： 模板名称 模板描述 关键字： 第 1 页/共 1 页 共 0 条记录 每页 行

## /device_firmware_upgrade.asp

- title: System Tools - Firmware
- frames: 1
- forms: 2
- links: 1
- asp refs: 6
- goform refs: 2
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm?type=fireware, /goform/aspForm?type=fireware
- goform refs: /goform/aspForm, /goform/aspForm?type=fireware
- preview: 本地升级 设备上运行的软件版本可以升级，以便提供更多的功能和更稳定的性能。您可以从 H3C的技术支持网站 获取最新的软件版本。 当前内置软件版本: document.write( FirwareVerion ); 内置软件生成日期: document.write( FirwareDate ); 注意： 为防止配置数据丢失，升级前请备份当前版本的配置文件。在升级软件期间，请不要断电。 在线升级 if(1 == bUpdateFlag) { document.write('<TR height=30 ><TD class=textCell style="padding-left:10; padding-right:10;color:#FF0000;">目前最新版本:&nbsp;'+new_version+'</TD></TR>'); } else { document.write('<TR height=30 ><TD class=textCell style="padding-left:10; padding-right:10;color:#FF0000;">目前软件已经是最新版本</TD></TR>'); } 注意： 为防止配置数据丢失，在线升级前请备份当前版本的配置文件。在升级软件期间，请不要断电。 注意： 若AP本地版本高于推荐版本，升级之前需开启“强制AP与管理器上的AP版本

## /device_remote_manage.asp

- title: Firewall_Security
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: 远程web管理 启用远程web管理 访问方式： HTTP HTTPS 远程管理PC的IP范围： -- 设备的远程管理端口： (范围:1~65535, 缺省值:8989) 在浏览器地址栏输入http://WAN IP:port 或https://WAN IP:port，进行远程管理。 选择HTTPS方式时，请按浏览器的提示安装证书，进行访问。 远程telnet管理 启用远程telnet管理 远程管理PC的IP范围： -- 设备的远程管理端口： (范围:1~65535, 缺省值:2323)

## /device_remote_xfrp.asp

- title: Remote help
- frames: 0
- forms: 1
- links: 2
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 远程运维 该功能开启后，允许维护人员通过'H3C点点通'APP扫描二维码，远程登录管理本设备，请谨慎开启！ 同意 《远程运维用户协议》 免密登录： 是 否 远程运维时长： 远程运维结束时间： 天(范围:0~365, 缺省值:30天，0天代表永久) 运维ID:

## /device_restart.asp

- title: System Tools - Restart
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: 重启动 可按下面按钮强制设备重启动 注意: 在设备重启动期间，请不要将设备断电。 document.write('<tr><td colspan=3 class=tb_text_title>定时重启</td></tr>'); document.write('<tr><td height=10></td></tr>'); document.write('<tr><td colspan=1 class=tb_td_h25_p20_right width=14% class=textcell>定时重启:</td>'); document.write('<td width=5%>'); document.write('<td>'); document.write('<select id="reboot_switch" name="reboot_switch" style ="FONT-SIZE:10pt; WIDTH:8%; height:22px;" onchange=SetEnableTime(this.form) >'); document.write('<option value=0 >禁用</option>' ); document.write('<option value=1 >启用</option>' ); document.write('</select>'); docum

## /device_set_manage.asp

- title: System Tools - Backup
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 2
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm, /goform/aspForm?type=config
- preview: 备份系统设置信息 单击‹备份›按钮，可以把所有的设置信息打包成一个文件，备份到PC上。 从文件中恢复设置信息 单击‹浏览›按钮，选择一个以前备份的文件，然后单击‹恢复›按钮，可以恢复到以前的设置状态。恢复设置之后，设备将自动重启动。 恢复到出厂设置 单击‹复原›按钮，当前的所有设置都将恢复到出厂时的初始状态，恢复完成后设备将自动重启。

## /device_time_set.asp

- title: System Tools - timezone
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 系统时间设置 您必须先连上Internet通过网络获取到系统时间或到此页手动设置系统时间后，其他功能（如访问控制）中的时间限定才能正确生效。 通过网络获取系统时间 时区： GMT -12:00日界线西 GMT -11:00中途岛，萨摩亚群岛 GMT -10:00夏威夷 GMT -9:00阿拉斯加 GMT -8:00太平洋时间（美国和加拿大）；蒂华纳 GMT -7:00山地时间（美国和加拿大） GMT -7:00亚利桑那 GMT -7:00奇瓦瓦，拉巴斯，马扎特兰 GMT -6:00萨斯喀彻温 GMT -6:00中部时间（美国和加拿大） GMT -6:00中美洲 GMT -6:00瓜达拉哈拉，墨西哥城，蒙特雷 GMT -5:00波哥大，利马，基多 GMT -5:00东部时间（美国和加拿大） GMT -5:00印地安那州（东部） GMT -4:00大西洋时间（加拿大） GMT -4:00加拉加斯，拉巴斯 GMT -4:00圣地亚哥 GMT -3:30纽芬兰 GMT -3:00巴西利亚 GMT -3:00布宜诺斯艾利斯，乔治敦 GMT -3:00格陵兰 GMT -2:00中大西洋 GMT -1:00佛得角群岛 GMT -1:00亚速尔群岛 GMT 格林威治标准时间：都柏林，爱丁堡，伦敦，里斯本 GMT 卡撒布兰卡，蒙罗维亚 GMT +1:00阿姆斯特丹，柏林，伯尔尼，罗马，斯德哥尔摩 G

## /device_usb.asp

- error: Request failed with status code 400

## /device_user_manage.asp

- title: Welcome - Password
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 登录管理设置 LAN内管理PC的IP范围： -- 超时时间： 分钟(范围:5~120, 缺省值:5) 验证码功能： 启用 禁用 当前登录用户 用户名 IP 地址 登录时间 操作 showLoginUserList();

## /device_userpass_manage.asp

- title: Welcome - Password
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 用户密码管理 新密码： (范围:6~31个字符) 确认密码： (范围:6~31个字符) 密码提示： (可选，范围:1~15个字符)

## /dhcp_static.asp

- title: DHCP_STATIC
- frames: 2
- forms: 1
- links: 0
- asp refs: 6
- goform refs: 1
- frame srcs: /arp_tmp.asp, /dhcp_staticlist.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: DHCP静态表 document.write('<TR class=tb_td_h25_p20_left><td colSpan=3>'); document.write('DHCP静态表可以根据客户端的MAC地址分配固定的IP地址，从而实现IP地址与MAC地址的一对一分配关系。&nbsp;&nbsp;&nbsp;&nbsp;'); if (2 != dialSwitchStatus) { document.write('当DHCP静态表中配置的表项和<A href="#" onclick=menu_navigation(\'arrARP\',\'arrARP\',0) class=map title=\'点击进入ARP绑定设置页面\'>ARP绑定表</A>中静态绑定的ARP冲突时，以ARP绑定表中的对应关系优先分配。</TR>'); } document.write('<tr class=spaceLine><TD colspan=3 class=spaceLine>'); document.write('<td valign=top height=40% width=800>'); document.write('<tr>'); document.write('<td class=tb_td_h25_left valign=bottom>'); var htmlboby="<t

## /dhcpd_client.asp

- title: ARP
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- frame srcs: /dhcpd_client_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; DHCP客户列表 var inputhtml="<input name=op_selctall id=op_selctall type=button class=Button value=全选 onclick=selectall() />"; inputhtml+="&nbsp;<input name=op_del id=op_del type=button class=Button value=释放 disabled onClick=deleteThem() />"; document.write(inputhtml); document.close(); 关键字: MAC地址 IP地址 主机名 第 1 页/共 1 页 共 0 条记录 每页 行

## /dhcpd_vlan.asp

- title: LAN Settings - DHCP Clients
- frames: 2
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /arp_tmp.asp, /dhcpd_vlan_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: DHCP服务器设置 如果网关地址与DHCP地址池不在同一网段，DHCP服务器将不能分配IP地址。 var vlan_intf_list = "VLAN1 "; var intflist = vlan_intf_list.split(" "); var j=0; var htmlboby="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby+="<td width=20 >&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<input type=hidden name=LANIP>"; htmlboby+="<input type=hidden name=LANMASK>"; htmlboby+="<input type=hidden name=MACVAL>"; htmlboby+="<td width=520 valign=top class=textCell>"; htmlboby+="<iframe name='hf' src=

## /faq.asp

- title: H3C ERG2系列路由器常见问题处理指南-WebHelp
- frames: 0
- forms: 0
- links: 36
- asp refs: 0
- goform refs: 0
- preview: 目录 1 常见问题处理... 1-1 1.1 管理密码丢失.. 1-1 1.2 恢复出厂设置.. 1-1 1.3 端口映射不成功.. 1-1 1.4 设置ARP双向绑定（针对客户端为静态分配地址的情况）.. 1-2 1.5 局域网部分或者全网PC掉线、无法访问Internet 1-2 1.6 上网速度慢，玩游戏卡.. 1-3 1.7 无法远程访问路由器.. 1-5 1.8 升级过程中出现问题解答.. 1-5 1.9 设备各指示灯含义.. 1-5 1.10 如何设置端口限速和网络连接数，并查看端口/IP流量.. 1-6 1.11 如何限制某些应用.. 1-7 1.12 如何划分VLAN，实现单臂路由，禁止网段间互访.. 1-8 1.13 VPN典型组网配置.. 1-9 1.14 企业、网吧、酒店典型组网配置.. 1-9 1.15 AP无法管理.. 1-9 1.16 用户手机未弹出portal认证.. 1-9 1.17 如何抓包.. 1-10 2 获取售后服务及相关资料... 2-11 1 常见问题处理 1.1 管理密码丢失 方法一： 通过USB恢复默认密码(支持USB接口设备) 在登录页面点击“忘记密码”，按照提示下载如：ER8300G2_restore.txt( ER8300G2对应产品名)，将该文件放入U盘(目前只支持FAT32格式的U盘)中，将U盘插入设备USB接口，设备登录密

## /fw_inboundrule.asp?refresh=yes

- title: 入站通信策略
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /fw_inboundrule_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 入站通信策略设置 入站通信策略主要控制从因特网到局域网方向的数据流。可使用数据包的协议类型、源IP地址、源端口、目的IP地址、目的端口及生效时间来控制因特网中的计算机访问局域网中的资源。 入站通信缺省策略： if(nat_mode == 1) { document.write('<option value=1 >允许</option>'); } 禁止 关键字: 服务类型 状态 描述 var htmlboby="<tr>"; htmlboby+="<form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby+="<td width=30>&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby+="<td width=550>"; htmlboby+="<table border=0>"; html

## /fw_outboundrule.asp?refresh=yes

- title: 出站通信策略
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /fw_outboundrule_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 出站通信策略设置 出站通信策略主要控制从局域网到因特网方向的数据流。可使用数据包的协议类型、源IP地址、源端口、目的IP地址、目的端口及生效时间来控制局域网中的计算机访问因特网中的资源。 出站通信缺省策略： 允许 禁止 关键字: 服务类型 状态 描述 var htmlboby="<body bgcolor=#ffffff leftMargin=0 topMargin=0 MARGINWIDTH=0 MARGINHEIGHT=0 border=0"; htmlboby+="table class=globtable ><tr>"; htmlboby+="<form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby+="<td width=30>&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby

## /fw_quickconfig.asp

- title: 防火墙设置
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: 防火墙设置 启用防火墙功能

## /guide_set.asp

- title: 欢迎使用配置向导
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: if (canvas_support == true) document.write("<canvas id=progress_1 width=40px height=520px ></canvas>"); else document.write("<canvas id=progress_1 style='width:40px;height:520px;'></canvas>"); WAN口设置 LAN口设置 无线网络设置 登录密码设置 帮助： 静态地址：手动为WAN接口设置IP地址和子网掩码。 动态地址：设置WAN接口作为DHCP客户端，使用DHCP方式获取IP地址。 PPPoE：设置WAN接口作为PPPoE客户端，如果您忘记了宽带账号或密码，请咨询宽带提供商：电信10000、移动10086、联通10010。 禁用：人为对接口进行禁用设置，此WAN接口将不再起作用。 if (canvas_support == true) document.write("<canvas id=progress_2 width=40px height=520px></canvas>"); else document.write("<canvas id=progress_2 style='width:40px;height:520px;'></canvas>"); WAN口设置 LAN口设置 无线网络

## /ip_statistics.asp?refresh=yes

- title: FLUX_statistics
- frames: 0
- forms: 1
- links: 0
- asp refs: 6
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: IP流量统计 统计状态: 启用IP流量统计 查看模式： 比特模式 包模式 IP选择: var count1=datelist.length; for(var ip_num=0;ip_num<count1 && ip_num<5;ip_num++) { var inputhtml4=""; var datelist1=datelist[ip_num].split(";"); if(ip_num == 0) { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+ip_num+" onClick=restart() checked>&nbsp;&nbsp;"+datelist1[0]+"&nbsp;&nbsp;"; } else { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+ip_num+" onClick=restart() >&nbsp;&nbsp;"+datelist1[0]+"&nbsp;&nbsp;"; } document.write(inputhtml4); document.close(); } 在线主机

## /ipqos_limit_channel.asp?refresh=yes

- title: qos application
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipqos_limit_channel_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 限制通道管理 启用限制通道： 建议：需要进行抑制的报文，如大流量P2P下载报文，请选择从本通道发送。 每接口上行流量上限： Mbps(范围:0.001~1000, 支持小数点后三位数字) 每接口下行流量上限： Mbps(范围:0.001~1000, 支持小数点后三位数字) 端口选择列表 var htmlboby="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby +="<table border=0><tr><td colspan=4 valign=top>&nbsp;"; htmlboby +="<tr>"; htmlboby +="<td width=30>&nbsp;"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="</td>"; htmlboby +="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby +="<td wid

## /ipqos_natconn.asp?refresh=yes

- title: QOS_nat
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipqos_natconn_list.asp
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; if (pos !=-1) { var start=pos+8; var end=allcookies.length; var value=allcookies.substring(start,end); qoscfgmode=Number(value); } else { qoscfgmode=0; } if (qoscfgmode==0) { //menu_navigation("arrIpConnet","arrIpConnet",1) //buildNavigatorTab(arrIpConnet, 1) } else { //menu_navigation("arrDiffServQos","arrDiffServQos",5) //buildNavigatorTab(arrDiffServQos, 5) } 网络连接限数 启用网络连接限数 注意：表项按序号顺序匹配，先匹配先生效。 var htmlboby="<tr><form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby+="<td width=30>&nbsp;"; htmlboby+="<td width=530>"; htmlboby+="<TABLE cell

## /ipqos_natconn_vlan.asp?refresh=yes

- title: VLAN_QOS_nat
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipqos_natconn_vlan_list.asp
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; VLAN网络连接限数 启用VLAN网络连接限数 注意：表项按序号顺序匹配，先匹配先生效。 关键字: VLAN接口 描述 var htmlboby = "<tr><form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby += "<td width=30>&nbsp;"; htmlboby += "<td width=530>"; htmlboby += "<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby += "<tr><td width=530 colSpan=3 align=center>"; htmlboby += "<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby += "<table border=0>"; htmlboby += "<TR id=qosip_priority>"; htmlboby += "<TD width=150 class=nameTextCell>表项序号：</TD>"; htmlboby += "<TD w

## /ipqos_private_channel.asp?refresh=yes

- title: qos application
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipqos_private_channel_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 绿色通道管理 启用绿色专用通道： 建议：需要保证时延的交互性应用报文，如游戏类报文，请选择从本通道发送。 注意：请勿将绿色通道带宽设置过大，以免对普通流量产生影响! 每接口上行流量上限： Mbps(范围:0.001~1000, 支持小数点后三位数字) 每接口下行流量上限： Mbps(范围:0.001~1000, 支持小数点后三位数字) 启用数据包长度选择，数据包长度小于 128 64 192 256 字节 启用端口选择 关键字: 端口号 应用名称 var htmlboby="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby +="<table border=0><tr><td colspan=4 valign=top>&nbsp;"; htmlboby +="<tr>"; htmlboby +="<td width=30>&nbsp;"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="</td>"; htmlboby +="<iframe

## /ipqos_rate_limit.asp?refresh=yes

- title: QOS_ip
- frames: 1
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: /ipqos_rate_limit_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; IP流量限制 启用IP流量限制 允许每IP通道借用空闲的带宽 每IP通道只能使用预设的带宽 注意：表项按序号顺序匹配，先匹配先生效。 var htmlboby="<tr>"; htmlboby += "<form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby += "<td width=5>&nbsp;"; htmlboby += "<iframe name='hf' src='arp_tmp.asp' width=0 height=0></iframe>"; htmlboby += "<td width=510 valign=top>"; htmlboby += "<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby += "<TR><td width=510 colSpan=3 align=center>"; htmlboby += "<table border=0>"; htmlboby += "<TR id=qosip_priority>"; htmlboby += "<TR class="+"textCell"+" id=qosip_prio

## /ipsec_help.asp?refresh=yes

- title: VPN 说明
- frames: 0
- forms: 0
- links: 3
- asp refs: 3
- goform refs: 0
- preview: buildNavigatorTab(arrVPNwizard, 1) 说明 此向导将通过四步简单的设置帮助您完成IPSec VPN的创建。 通过向导完成设置之后，您可以在VPN设置栏编辑相应的参数，向导中所涉及的参数与VPN设置栏对应关系如下： 安全策略名称、对端子网IP/掩码： IPSec安全策略 预共享密钥(PSK)、对端地址、协商模式： IKE对等体 ID类型、对端ID、本端ID： IKE对等体

## /lan_local_seter.asp?refresh=yes

- title: DHCP_server
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: IP地址： 子网掩码： MAC克隆 使用设备MAC： document.write(LAN_mac); 手工输入MAC：

## /lan_port_mirror.asp

- title: DHCP_server
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: 端口镜像 端口镜像能够将被镜像端口的报文自动复制到镜像端口，实时提供各端口传输状况的详细资料，方便网络管理人员进行流量监控、性能分析和故障诊断。 端口 镜像端口 被镜像端口 show_port_mirror(this.form); if (support_monitor_port_tag) { var m=""; m+="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; m+="<tr id=tag_line><TD width=200 class=nameTextCell>镜像端口的报文TAG方式:"; m+="<TD width=30><td width=250 class=textCell ><select name=tagType>"; m+="<option value=0 selected>默认"; m+="<option value=1 selected>tagged"; m+="<option value=3 selected>untagged"; m+="</select>"; document.write(m); }

## /lan_port_set.asp

- title: DHCP_server
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 端口设置 端口设置允许您为设备LAN口设置工作模式、广播风暴抑制、流控等属性。 端口 端口模式 广播风暴抑制 流控启用 show_port_set(this.form);

## /lan_wan_seter.asp

- title: WAN_link_speed
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 0
- form actions: (empty)
- preview: (empty)

## /maintain_checkout.asp

- title: System Tools - Maintenance
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 定位信息导出 单击‹导出›按钮，将会把当前设备的故障定位信息导出到您指定的路径下，导出的信息文件只供H3C技术人员分析定位，在您获取技术支持时，请提供此文件。 if (1 == IsSupport_Upload) { document.write('<tr><TD class=spaceLine ><HR>'); document.write('<tr><TD class=spaceLine >'); document.write('<TR><TD width=800>'); document.write('<TABLE cellSpacing=0 cellPadding=2 border=0 width=800>'); document.write('<TR>'); document.write('<TD width=600 class=tb_td_h25_p20_left>把当前设备的故障定位信息上传至云服务器。'); document.write('<TD width=80 align=right><INPUT class=button id=upload_button type=button value=上传 onclick=upload_sysinfo()>'); document.write('</TABLE>'); }

## /maintain_diag.asp

- title: Ping
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 0
- form actions: (empty)
- preview: ping通信测试 路由跟踪测试

## /maintain_feedback.asp

- title: Feedback
- frames: 0
- forms: 1
- links: 2
- asp refs: 0
- goform refs: 0
- form actions: (empty)
- preview: 技术支持 document.write('<P> 新华三智能终端有限公司一直在努力提供最方便、优质的产品，如果您遇到任何问题或疑问，请访问<a href=\"'+PRODUCT_HELP_URL+'\" class=map title=\"点击进入在线客服平台\" target=_blank >智能终端在线平台</a>或者微信扫描下面的二维码加入\"新华三智能终端\"获取帮助。</P>'); 客服热线：400-600-6363 客服邮箱：service@h3c.com H3C网站：http://www.h3c.com

## /maintain_history.asp

- title: FLUX_statistics
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 0
- frame srcs: /maintain_monitor.asp
- form actions: (empty)
- preview: 性能监视 性能监视功能以折线图的方式提供对系统CPU以及内存使用情况的实时监视，在监视过程中请不要对其他页面进行操作。

## /maintain_logs.asp

- title: System Tools - Logs
- frames: 0
- forms: 1
- links: 0
- asp refs: 5
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 日志信息 提示：点击日志信息的各属性标题，可进行排序；双击日志表项，可查看该日志详细信息和操作建议。 自动刷新： var j = set_interval_time.length; for (var i = 0; i < j; i++) { if (set_interval_time[i] != refresh_interval) { if (set_interval_time[i] == '0') { document.write('<option value=' + set_interval_time[i] + '>' + "禁止"); } else { document.write('<option value=' + set_interval_time[i] + '>' + set_interval_time[i]); } } else { if (set_interval_time[i] == '0') { document.write('<option value=' + set_interval_time[i] + ' selected>' + "禁止"); } else { document.write('<option value=' + set_interval_time[i] + ' selected>' + set_interval_time[i]); } 

## /maintain_logs_config.asp

- title: System Tools - Logs
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: 日志管理 日志记录等级 emergency(0) alert(1) critical(2) error(3) warning(4) notice(5) informational(6) debug(7) 日志来源 系统 配置 安全 流量信息 VPN 日志服务器 发送到日志服务器 本地不记录日志 (新生成的日志不被记录，无法通过“日志信息”页面查看) 提示：日志信息只记录指定来源并且等级数值不大于日志记录等级数值的日志信息。

## /maintain_maintenance.asp

- title: System Tools - Maintenance
- frames: 0
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 系统自检 单击‹开始›按钮，将对设备当前的运行和配置情况进行检查，反馈设备配置是否合理及设备运行是否正常等信息。 var htmlboby="<table class=globtable ><tr><td colSpan=4>&nbsp;"; var htmlboby="<tr><form name=fomSetup method=POST>"; htmlboby+="<td width=15>&nbsp;"; htmlboby+="<td width=500>"; htmlboby+="<TABLE width=100% border=0 cellPadding=2 cellSpacing=0>"; htmlboby+="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&n

## /maintain_running.asp

- title: Advanced Status
- frames: 1
- forms: 1
- links: 2
- asp refs: 1
- goform refs: 1
- frame srcs: /flow_polling2.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 基本信息 生产序列号:document.write( oui_sn ); 软件版本:document.write( run_code_ver ); Bootrom版本:document.write( boot_code_ver ); 硬件版本:document.write( hw_ver ); 运行时间:document.write( runtime ); 系统时间:document.write( sData ); 工作模式:document.write( deviceWorkMode ); 系统资源 CPU使用：document.write(realtime_cpurate); 内存使用： document.write(realtime_memoryrate); 端口状态 WAN网口 刷新 自动刷新(秒): 禁止 5 10 15 20 25 30 35 40 45 50 55 60 var tmp=lan_local_info; tt=tmp.split(';'); lan_ip=tt[0]; lan_mask=tt[1]; var tt1=lan_dhcp_info[0].split(';'); if(tt1[2] == 1) { dhcp_en="启用"; dhcp_addr = tt1[3] + "-" + tt1[4]; } else{ dhcp_en="禁用"; } L

## /maintain_tcpdump.asp

- title: Tcpdump
- frames: 0
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 0
- form actions: (empty)
- preview: 抓包设置

## /maintain_vlan_status.asp

- title: LAN Info
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 0
- form actions: (empty)
- preview: VLAN状态 show_ip_info(); VLAN信息 show_phy_para();

## /maintain_wan_status.asp

- title: WAN Info
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: show_ip_interface_info(); show_atm_para(); show_port_detail_info();

## /maintain_wireless_status.asp

- error: Request failed with status code 400

## /port_statistics.asp?refresh=yes

- title: FLUX_statistics
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /port_monitor.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 端口流量统计 查看模式: 比特模式 包模式 端口选择: var count1=port_stat.length; for(var port_num=0;port_num<count1;port_num++) { var inputhtml4=""; if(port_num == 0) { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+port_num+" onClick=restart() checked >&nbsp;&nbsp;"+port_stat[port_num][0]+"&nbsp;&nbsp;"; } else { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+port_num+" onClick=restart() >&nbsp;&nbsp;"+port_stat[port_num][0]+"&nbsp;&nbsp;"; } document.write(inputhtml4); document.close(); } 禁止 5 10 15 20 25 30 35 40 45 50 55 60 秒

## /prostat_ids.asp

- title: Run Info
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: IDS统计 IDS统计信息显示的是设备所检测到的各类攻击类型的数据包个数，设备将丢弃该相应的数据包。通过观察这些统计数据的变化，您可以了解到设备可能遭受到了什么样的攻击。 攻击类型 数据包个数 WAN口Ping检测 document.write(ids_stat[0]); TCP SYN扫描 document.write(ids_stat[1]); TCP Stealth FIN扫描 document.write(ids_stat[2]); TCP Xmas Tree扫描 document.write(ids_stat[3]); TCP NULL扫描 document.write(ids_stat[4]); UDP扫描 document.write(ids_stat[5]); SYN Flood攻击 document.write(ids_stat[6]); UDP Flood攻击 document.write(ids_stat[7]); ICMP Flood攻击 document.write(ids_stat[8]); Smurf攻击 document.write(ids_stat[9]); WinNuke攻击 document.write(ids_stat[10]); Fraggle攻击 document.write(ids_stat[13]); IP Spoofing攻击 do

## /prostat_war.asp

- title: Run Info
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: 安全统计 开启数据包统计功能 数据包类型 总包数 TCP数据包 UDP数据包 ICMP数据包 其它 报文源认证失败 document.write(fstat[0]); document.write(fstat[1]); document.write(fstat[2]); document.write(fstat[3]); document.write(fstat[4]); LAN侧可疑 document.write(ustat[0]); document.write(ustat[1]); document.write(ustat[2]); document.write(ustat[3]); document.write(ustat[4]); WAN侧非法 document.write(wstat[0]); document.write(wstat[1]); document.write(wstat[2]); document.write(wstat[3]); document.write(wstat[4]); ● 报文源认证失败的数据包: 是指在LAN内网络环境中本设备认为是非法的主机发送的数据包。 ● LAN侧可疑的数据包: 是指在LAN内网络中无法确定是否真实存在的主机发送的数据包。 ● WAN侧非法的数据包: 是指INTERNET上主动发往设备WAN口的非法数据包。

## /protect_arp.asp

- title: SECURITY_arp
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: ARP报文合法性检查 丢弃源MAC地址不合法的ARP报文 丢弃源MAC地址不一致的ARP报文 ARP报文学习抑制 免费ARP 设备发送免费ARP可以防止LAN或WAN侧的主机受到ARP攻击和欺骗。免费ARP发送间隔越小，主机防ARP攻击能力越强，但对网络整体性能影响越大。 检测到ARP欺骗时，发送免费ARP报文 LAN内主动发送免费ARP报文，发送间隔： 毫秒(范围:10~1800000, 缺省值:50) WAN口主动发送免费ARP报文，发送间隔： 毫秒(范围:10~1800000, 缺省值:50)

## /protect_auth.asp

- title: IDS
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: 报文源认证 本功能将对内网发送的报文进行源IP和源MAC认证，如果报文的源IP或源MAC来自不存在的主机，该报文将被丢弃。 开启本功能可防止内网的欺骗报文，提高网络稳定性。 启用基于静态路由的报文源认证功能 启用基于ARP绑定、DHCP分配ARP防护下的报文源认证功能 启用基于动态ARP的报文源认证功能

## /protect_ids.asp

- title: IDS
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: IDS防范 启用IDS防范功能 丢弃攻击报文，不记入日志 丢弃攻击报文，并记入日志 WAN口Ping扫描 UDP扫描 TCP SYN扫描 TCP NULL扫描 TCP Stealth FIN扫描 TCP Xmas Tree扫描 SYN Flood攻击 UDP Flood攻击 ICMP Flood攻击 Smurf攻击 WinNuke攻击 Fraggle攻击 Land攻击 IP Spoofing攻击 碎片包攻击 TearDrop攻击 Ping Of Death攻击

## /protect_limit.asp?refresh=yes

- title: ARP
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- frame srcs: /blist.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; 异常主机流量防护 开启异常主机流量防护功能后，可以保证设备受到异常流量攻击时仍可正常工作。为了更准确的区分流量的合法性，建议开启报文源认证页面的相关功能。下挂路由器的流量不在异常流量防护功能处理范围之内。 启用异常主机流量防护功能，设置异常流量阈值为Mbps(必选，1~100Mbps)，防护等级： 高：流量超过设定的阈值，将异常的主机添加到攻击列表，生效时间 5分钟 30分钟 12小时 中：流量超过设定的阈值，将主机上行流量控制在阈值范围内 低：流量超过设定的阈值，仅记录日志，仍然允许其访问本设备和Internet 如果某台主机的MAC地址在如下攻击列表中，那么这台主机将被阻断一段时间，在这个时间段内主机将不能访问本设备和Internet，你也可以将其选中，并通过"删除"按钮将其从列表中删除。 var inputhtml="<INPUT type=button name=st_selctall id=st_selctall class=button value=全选 onClick=selectall()>"; inputhtml+="<INPUT type=button name=st_new id=st_new class=button value=刷新 onClick=getrefresh()>"; inputhtml+="<

## /route_policy_route.asp?refresh=yes

- title: 策略路由
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /route_policy_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; 策略路由表 var htmlboby=""; htmlboby +="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby +="<td width=30>&nbsp;"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="</td>"; htmlboby +="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby +="</iframe>"; htmlboby +="<td width=500 valign=top>"; htmlboby +="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby +="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; htmlboby 

## /route_static.asp?refresh=yes

- title: Static Router
- frames: 2
- forms: 1
- links: 0
- asp refs: 6
- goform refs: 1
- frame srcs: /arp_tmp.asp, /route_table_view.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 静态路由表 关键字: 描述 目的地址 子网掩码 下一跳地址 出接口 var htmlboby="<tr>"; htmlboby+="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=nowait value=1>"; htmlboby+="<input type=hidden name=GO value='2;route_static.asp'>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby+="</iframe>"; htmlboby+="<td width=500 valign=top>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby+="<tr class=spaceLine><TD colspan=3 clas

## /snmp_basic_set.asp

- error: Request failed with status code 400

## /snmp_community_set.asp

- error: Request failed with status code 400

## /snmp_group_set.asp?refresh=yes

- error: Request failed with status code 400

## /snmp_user.asp

- error: Request failed with status code 400

## /static_dns_server.asp?refresh=yes

- title: STATIC DNS SERVER
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /static_dns_server_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 静态域名设置 var htmlboby="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby+="<td width=10>&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=tblIndex>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="</td>"; htmlboby+="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby+="</iframe>"; htmlboby+="<td width=500 covalign=top>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%> "; htmlboby+="<TR ><TD width=120 class=nameTextCell>域名：</TD><TD width=30>&n

## /switch_list.asp

- title: Switch List
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 交换机统计 设备最大支持数量：document.write("16")； 当前已接入数量：document.write(switch_online_num()) 交换机列表 按关键字过滤： 型号 序列号 IP地址 MAC地址 状态 软件版本 工作模式 故障类型 备注 关键字： 自动刷新(秒)： 禁止 5 10 15 20 25 30 35 40 45 50 55 60 第 1 页/共 1 页 共 0 条记录 每页 行

## /switch_manage.asp

- title: Title
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: 交换机管理设置 交换机管理功能： 禁用 启用

## /switch_version_upload.asp

- title: Title
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 3
- form actions: /goform/aspForm?type=apversion
- goform refs: /goform/aspForm, /goform/aspForm?type=apversion, /goform/aspForm?type=switchversion
- preview: 本地版本 本地升级 注意：在上传版本期间，请不要断电。

## /tr069_basic_set.asp

- error: Request failed with status code 400

## /version_manage.asp

- title: System Tools - Firmware
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 3
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm?type=apversion
- goform refs: /goform/aspForm?type=apversion, /goform/aspForm?type=apversion&, /goform/aspForm?type=delapversion
- preview: 当前AP版本 AP版本上传 注意： 在上传软件版本期间，请不要断电。

## /vpn_ike_peer.asp?refresh=yes

- title: IKE PEER
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ike_peer_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: // // //buildNavigatorTab(arrIKE, 3) // // 对等体 对等体的配置修改后，需要重新启用(先禁用再启用)引用该对等体的IPSEC安全策略或重新使能IPSEC功能，新的配置才能生效。 var htmlboby="<FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<input type=hidden name=peer_id_type id=peer_id_type value=0>"; htmlboby+="<td width=30>&nbsp;<td width=600 valign=top>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=10

## /vpn_ike_proposal.asp?refresh=yes

- title: IKE PROPOSAL
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ike_proposal_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: // // //buildNavigatorTab(arrIKE, 2) // // 安全提议 安全提议的配置修改后，需要重新启用(先禁用再启用)引用该安全提议的IPSEC安全策略或重新使能IPSEC功能，新的配置才能生效。 var htmlboby=""; htmlboby+="<FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<td width=30>&nbsp;<td width=500 valign=top>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby+="<tr class=spaceLine><TD colspan=3 class=s

## /vpn_ipsec_intf.asp?refresh=yes

- title: IPSec INTERFACE
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipsec_intf_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: // //buildNavigatorTab(arrIKE, 1) // 虚接口 虚接口的配置修改后，需要重新启用(先禁用再启用)引用该虚接口的IPSEC安全策略或重新使能IPSEC功能，新的配置才能生效。 var htmlboby="<tr><FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="<input type=hidden name=refcnt id=refcnt value=0>"; htmlboby +="<td width=30>&nbsp;<td width=600 valign=top> "; htmlboby +="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby +="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; 

## /vpn_ipsec_policy.asp?refresh=yes

- title: IPSec安全策略
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipsec_policy_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: // // //buildNavigatorTab(arrIKE, 5) // // IPSec设置 启用IPSec功能 安全策略 虚接口、IKE安全提议、IKE对等体和IPSEC安全提议的配置都修改完成后，只需要重新启用(先禁用再启用)相关的IPSEC安全策略一次或重新使能IPSEC功能一次，新的配置就能生效；另外，修改IPSEC安全策略的配置也能使新的配置生效。 var htmlboby=""; htmlboby+="<FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<td width=30>&nbsp;<td width=800 valign=top>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 bor

## /vpn_ipsec_proposal.asp?refresh=yes

- title: IPSec安全提议
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipsec_proposal_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: // // //buildNavigatorTab(arrIKE, 4) // // 安全提议 安全提议的配置修改后，需要重新启用(先禁用再启用)引用该安全提议的IPSEC安全策略或重新使能IPSEC功能，新的配置才能生效。 var htmlboby="</TR>"; htmlboby+="<tr><FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<td width=30>&nbsp;<td width=600 valign=top>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby+="<tr class=spaceLine><TD colspan=

## /vpn_ipsec_sa.asp

- title: IPSec Status
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: //buildNavigatorTab(arrIPSec, 1) 安全联盟SA 通过安全联盟SA，IPSec能够对不同的数据流提供不同级别的安全保护。在这里可以查询到相应隧道当前状态，了解隧道建立的各个参数。 第 1 页/共 1 页 共 0 条记录 每页 行

## /vpn_l2tp_lac.asp

- title: VPN_L2TP_Settings - LAC
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: LAC 启用LAC L2TP用户名： (范围:1~31个字符) L2TP密码： (范围:1~31个字符) L2TP服务器地址： 本端名称： (范围:1~15个字符) 地址获取方式： 静态 动态 静态IP地址： 启用隧道认证 隧道认证密码： (范围:1~15个字符) HELLO报文间隔： 秒(范围:60~1000, 缺省值:60) 绑定接口： for(var current_number=0; current_number <= wan_connection_list.length; current_number++) { if (0 == current_number) { document.write( "<option value="+current_number+">"+"请选择"); } else if (wan_connection_list[current_number-1] != "") { document.write("<option value="+wan_connection_list[current_number-1]+">"+wan_connection_list[current_number-1]); } }

## /vpn_l2tp_lns.asp

- title: VPN_L2TP_Settings - LNS
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: LNS 启用LNS L2TP服务器名称： (范围:1~15个字符) 地址池： -- 启用隧道认证 隧道认证密码： (范围:1~15个字符) HELLO报文间隔： 秒(范围:60~1000, 缺省值:60)

## /vpn_l2tp_lns_user.asp?refresh=yes

- title: VPN_L2TP_Settings - USER
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /vpn_l2tp_lns_user_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; LNS用户设置 var htmlboby="<tr><FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="<input type=hidden name=refcnt id=refcnt value=0>"; htmlboby +="<td width=30>&nbsp;<td width=600 valign=top> "; htmlboby +="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby +="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby +="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; htmlbo

## /vpn_l2tp_session.asp

- title: VPN_L2TP_Settings - L2TP_SESSION
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- frame srcs: /vpn_l2tp_lns_tunnel_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; L2TP 客户端信息 show_l2tp_info(); L2TP 服务端会话信息 关键字： 用户名 对端地址 对端主机名 第 1 页/共 1 页 共 0 条记录 每页 行

## /wan_NAT.asp

- title: WAN_NAT
- frames: 0
- forms: 1
- links: 1
- asp refs: 1
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: NAT模式 使用 NAT地址转换 不使用 NAT地址转换 注意：当您不使用NAT地址转换时，NAT设置将不会生效。 NAT转换 var num=SNAT.length; for (var j = 0; j < num; j++) { document.write('<TR class=tb_td_h25_p20_left id=tr_line1>'); document.write('<TD align=left class=tb_td_h25_p20_left width=150>'+SNAT[j][0]+'地址转换方式:' + '<td width=30>' + '<td align=left width=300>' + '<TR class=tb_td_h25_p20_left id=tr_line2>' + '<TD colspan=3 align=left>' + '<table border=0>' + '<tr class=tb_td_h25_p20_left>' + '<td colspan=3 width=480>&nbsp;&nbsp;&nbsp;<input type=radio name=M2MNAT_TYPE'+j+' value=0 onclick=selectNatType2(this.form,'+j+')>&nbsp;&nbsp;自动使用'+SNA

## /wan_double_mode.asp

- title: WAN_link_speed
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 0
- form actions: (empty)
- preview: 连接速度和双工模式

## /wan_linkspy.asp

- title: WAN_link_speed
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 0
- form actions: (empty)
- preview: WAN线路检测 设置正确的线路检测参数，实时监控线路状态，达到线路故障时的及时切换。 启用检测，报文发送间隔为 秒，连续 次检测失败则认为线路不可用。

## /wan_mac_clone.asp

- title: WAN_link_speed
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 0
- form actions: (empty)
- preview: WAN网口MAC地址克隆 某些ISP要求注册您的MAC地址，只有您注册的那个MAC地址才能上网， 如果是这样的情况，本设备的MAC地址也必须改为那个曾经注册过的MAC地址。

## /wan_nat_one2one.asp

- title: WAN_NAT
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: 一对一地址转换 序号 启用 内网IP 公网IP var tt = natintf.split(" "); var len = tt.length; if(len>1) { document.write("<td width=100 align=center><nobr>出接口</nobr>"); } for(i=0;i<MAXLENGTH;i++) { if(i%2==0) document.write("<tr class=tb_tr_unblock>"); else document.write("<tr class=tb_tr_block>"); document.write("<td width=30 >"+(i+1)+ "<td width=30 ><input type=checkbox name=check"+i+" id=check"+i+">"+ "<td width=150 align=center><input type=text size=15 name=text_inIP"+i+" id=text_inIP"+i+">"+ "<td width=150 align=center><input type=text size=15 name=text_outIP"+i+" id=text_outIP"+i+">"); if(len>1) { document.

## /wan_new.asp?refresh=yes

- title: WAN_link_speed
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 0
- form actions: (empty)
- preview: 设置WAN口参数 接口网络带宽请设置与运营商分配的带宽值一致，否则会导致限速不准确或运营商路由策略不合理

## /wan_status_check.asp

- title: WAN_link_speed
- frames: 0
- forms: 3
- links: 2
- asp refs: 0
- goform refs: 4
- form actions: (empty), /goform/aspForm?type=addrpool, /goform/aspForm
- goform refs: /goform/aspForm, /goform/aspForm?type=addrpool, /goform/aspForm?type=balancerulelist, /goform/aspForm?type=deladdrpoollist
- preview: 多WAN工作模式 运营商接入模式 不同运营商接入 同运营商接入 运营商地址范围 下载电信地址范围 (设备已内置电信路由表) 导入电信地址范围： 下载联通地址范围 (设备已内置联通路由表) 导入联通地址范围： 自定义地址范围 导入自定义地址范围：

## /wan_subintf.asp

- error: Request failed with status code 400

## /wan_subintf_contype.asp

- error: Request failed with status code 400

## /wan_subintf_status.asp

- error: Request failed with status code 400

## /wlan_ac_client.asp

- title: ARP
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /wlan_ac_client_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 无线网络接入客户端列表 按关键字过滤： MAC地址 IP地址 主机名 连接SSID AP的MAC地址 信号强度 发送速率 接收速率 连接时间 备注 关键字： 自动刷新(秒)： 禁止 5 10 15 20 25 30 35 40 45 50 55 60 第 1 页/共 1 页 共 0 条记录 每页 行

## /wlan_acl.asp

- error: Request failed with status code 400

## /wlan_advance.asp

- error: Request failed with status code 400

## /wlan_basic.asp

- error: Request failed with status code 400

## /wlan_client.asp

- error: Request failed with status code 400

## /wlan_gw_wifi5.asp

- title: 无线基本配置
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 2.4G Wi-Fi5备用网络SSID管理 该页面只提供Wi-Fi5备用网络设置 启用SSID SSID名称: (范围:1～31个字符) 加密方式: 不加密 WPA-PSK/WPA2-PSK加密 5G Wi-Fi5备用网络SSID管理 启用SSID SSID名称: (范围:1～31个字符) 加密方式: 不加密 WPA-PSK/WPA2-PSK加密

## /wlan_sec.asp

- error: Request failed with status code 400

## /wlan_ssid_advance.asp

- title: 无线基本配置
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 二层漫游和禁止弱信号客户端接入设置 启用二层漫游情况下，低于漫游阈值的客户端会按照漫游保护周期进行漫游。 二层漫游 启用禁止弱信号客户端接入情况下，低于设置的信号强度值的客户端无法接入无线网络。 禁止弱信号客户端接入 提示：若同时启用“二层漫游”与“禁止弱信号客户端接入”，“禁止接入信号强度”需要比“漫游阈值”低，否则“二层漫游”功能将不生效。 协议漫游设置 启用协议漫游功能，支持协议漫游的终端将根据信号强度自动漫游。 协议漫游 广播探测设置 启用关闭广播探测功能的情况下，可能会导致一些客户端无法扫描到本设备的SSID。 关闭广播探测 频谱导航设置 开启频谱导航

## /wlan_ssid_basic.asp

- title: 无线基本配置
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 无线网络SSID设置-2.4G 该配置只提供默认模板的SSID-1设置，如果需要配置更多选项，请点击配置模板管理页面下的default模板。 SSID-1名称: (范围:1～31个字符) 加密方式: 不加密 WPA-PSK/WPA2-PSK加密 WPA2-PSK/WPA3-PSK加密 无线网络SSID设置-5G 5G-SSID-1名称: (范围:1～31个字符) 加密方式: 不加密 WPA-PSK/WPA2-PSK加密 WPA2-PSK/WPA3-PSK加密

## /yunwifi_register.asp

- title: ARP
- frames: 1
- forms: 1
- links: 1
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 云WiFi设置 启用云WiFi功能 连接状态 show_yunwifi_info(); 注册WiFi管理平台 如需要向 云WiFi管理平台 发起注册请求，请点击注册按钮。 show_interface_info(document.frmSetup);

## /acl_service_type.asp

- title: 服务类型管理
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /acl_service_type_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 服务类型 var htmlboby="<tr>"; htmlboby+="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=nowait value=1>"; htmlboby+="<input type=hidden name=GO value='2;acl_service_type.asp'>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0></iframe>"; htmlboby+="<td width=450 valign=top>"; htmlboby+="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; htmlboby+="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; htmlboby+="<tr class=spaceLin

## /fw_inboundrule.asp

- title: 入站通信策略
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /fw_inboundrule_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 入站通信策略设置 入站通信策略主要控制从因特网到局域网方向的数据流。可使用数据包的协议类型、源IP地址、源端口、目的IP地址、目的端口及生效时间来控制因特网中的计算机访问局域网中的资源。 入站通信缺省策略： if(nat_mode == 1) { document.write('<option value=1 >允许</option>'); } 禁止 关键字: 服务类型 状态 描述 var htmlboby="<tr>"; htmlboby+="<form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby+="<td width=30>&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby+="<td width=550>"; htmlboby+="<table border=0>"; html

## /fw_outboundrule.asp

- title: 出站通信策略
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /fw_outboundrule_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 出站通信策略设置 出站通信策略主要控制从局域网到因特网方向的数据流。可使用数据包的协议类型、源IP地址、源端口、目的IP地址、目的端口及生效时间来控制局域网中的计算机访问因特网中的资源。 出站通信缺省策略： 允许 禁止 关键字: 服务类型 状态 描述 var htmlboby="<body bgcolor=#ffffff leftMargin=0 topMargin=0 MARGINWIDTH=0 MARGINHEIGHT=0 border=0"; htmlboby+="table class=globtable ><tr>"; htmlboby+="<form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby+="<td width=30>&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby

## /lan_local_seter.asp

- title: DHCP_server
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: IP地址： 子网掩码： MAC克隆 使用设备MAC： document.write(LAN_mac); 手工输入MAC：

## /maintain_basic.asp

- title: Advanced Status
- frames: 0
- forms: 0
- links: 0
- asp refs: 5
- goform refs: 0
- preview: (empty)

## /userLogin.asp?expiretime=yes

- title: M50系统管理
- frames: 0
- forms: 1
- links: 1
- asp refs: 3
- goform refs: 0
- form actions: (empty)
- preview: dis_login(); 客服邮箱： service@h3c.com 扫码关注： 服务微信号

## /wan_new.asp

- title: WAN_link_speed
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 0
- form actions: (empty)
- preview: 设置WAN口参数 接口网络带宽请设置与运营商分配的带宽值一致，否则会导致限速不准确或运营商路由策略不合理

## /device_fireware_progress.asp?CHECK_FLAG=0

- title: System Tools - FirmwareP
- frames: 1
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: /device_fireware_background.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: document.write('<BR><BR><BR>'); document.write('<table border=0 height=26 width=60% cellpadding=0 cellspacing=0 align=center>'); document.write('<tr><td align=left valign=top nowrap bgcolor=#7094c0 height=26 width=5%></td>'); document.write('<td bgcolor=#7094c0 height=26 width=50%>&nbsp;</td>'); document.write('<td align=right valign=top nowrap bgcolor=#7094c0 height=26 width=5%></td></tr>'); document.write('<tr><td colspan=3 align=center>'); document.write('<table border=1 height=130 width=100% cellpadding=0 cellspacing=0 bordercolor=#9EA2A5>'); document.write('<tr><td height=100 align=center

## /acl_ipmac_mac_list.asp?datetime=

- title: ARP_MAC表
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 提示：如果表项显示为蓝色，则说明MAC过滤表中已有该表项。

## /acl_mac_filter.asp

- title: ACL MAC
- frames: 2
- forms: 1
- links: 0
- asp refs: 7
- goform refs: 1
- frame srcs: /arp_tmp.asp, /acl_mac_filter_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; MAC地址过滤表 启用MAC地址过滤功能 仅允许MAC地址列表中的MAC访问外网 仅禁止MAC地址列表中的MAC访问外网 关键字: MAC地址 描述 var htmlboby="<tr>"; htmlboby+="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby+="<td width=10>&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="</td>"; htmlboby+="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby+="</iframe>"; htmlboby+="<td width=500 covalign=top>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby+

## /acl_mac_filter_cfg.asp?datetime=

- title: MAC过滤
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: MAC地址： 描述： (可选, 范围:1~15个字符)

## /acl_mac_filter_list.asp

- title: ACL MAC LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /arp_tmp.asp

- title: w03756
- frames: 0
- forms: 0
- links: 0
- asp refs: 0
- goform refs: 0
- preview: (empty)

## /pop_import_macfilter.asp

- title: 从文件中导入MAC地址过滤表
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm?type=maclist
- goform refs: /goform/aspForm?type=maclist
- preview: 从文件中导入MAC地址过滤表 从文件中导入可以免除您逐条设置的麻烦。

## /acl_service_type_cfg.asp?datetime=

- title: 服务类型配置
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 服务类型： 协议类型： ALL TCP UDP 目的端口范围： -- (范围:1~65535)

## /acl_service_type_list.asp

- title: 服务类型
- frames: 0
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /act_app_qq_list.asp

- title: ER3200系统管理
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; 按关键字过滤： 特权号码 描述 关键字： 第 1 页/共 1 页 共 0 条记录 每页 行

## /act_file_filter_list.asp

- title: ER3200系统管理
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; 按关键字过滤： 文件后缀 描述 关键字： 第 1 页/共 1 页 共 0 条记录 每页 行

## /act_policy_cfg.asp?datetime=

- title: 行为策略配置管理
- frames: 4
- forms: 1
- links: 7
- asp refs: 4
- goform refs: 1
- frame srcs: /arp_tmp.asp, /act_app_qq_list.asp, /act_url_filter_list.asp, /act_file_filter_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 启用该策略 策略名称: * ( 范围:1~10个字符) 策略描述: (可选, 范围:1~15个字符) 适用用户组 适用时间组 //应用软件 IM软件 QQ特权号码 网站过滤 文件类型过滤 用户组设置 所有用户组 已添加用户组 时间组设置 所有时间组 已添加时间组 IM软件控制设置 启用IM软件控制功能 IM软件： 禁止QQ上线 禁止MSN上线 注意:RTX腾讯通与QQ属于类似业务，如需禁止QQ上线但仍需使用RTX，请配置允许访问的RTX服务器IP地址。 RTX服务器IP地址1： (可选) RTX服务器IP地址2： (可选) RTX服务器IP地址3： (可选) QQ特权设置 启用QQ特权号码 注意:QQ特权设置只有在禁止QQ上线的情况下,才能够设置 网站过滤设置 启用网站过滤功能 仅允许访问列表中的网站地址 仅禁止访问列表中的网站地址 注意: 网站控制功能只对Http协议(TCP:80)生效; 文件类型过滤设置 启用文件类型过滤功能 注意: 目前,文件过滤仅支持Http协议(TCP:80)下载;在新增或编辑文件后缀时,不需要输入'.',如文件为XX.pdf,则在新增或编辑文件后缀时,输入"pdf"即可.

## /act_policy_list.asp

- title: 用户列表管理
- frames: 0
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /act_url_filter_list.asp

- title: ER3200系统管理
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; 按关键字过滤： 关键字： 第 1 页/共 1 页 共 0 条记录 每页 行

## /act_policy_status_list.asp

- title: 用户列表管理
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /act_time_list.asp

- title: 用户列表管理
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /act_time_list_cfg.asp

- title: 时间管理
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /act_time_list_cfg.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 时间段名： * (范围:1~10个字符) 生效时间： -- 日 一 二 三 四 五 六 描 述： (可选, 范围:1~15个字符)

## /act_time_list_cfg.asp?datetime=

- title: 时间管理
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /act_time_list_cfg.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 时间段名： * (范围:1~10个字符) 生效时间： -- 日 一 二 三 四 五 六 描 述： (可选, 范围:1~15个字符)

## /act_user_list.asp

- title: 用户列表管理
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /act_user_list_cfg.asp

- title: 用户组配置
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /act_user_list_cfg.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 用户组名： * ( 范围:1~10个字符) 地址类型： IP地址 MAC地址 (IP地址段最多支持256个IP地址) 描述: (可选, 范围:1~15个字符)

## /act_user_list_cfg.asp?datetime=

- title: 用户组配置
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /act_user_list_cfg.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 用户组名： * ( 范围:1~10个字符) 地址类型： IP地址 MAC地址 (IP地址段最多支持256个IP地址) 描述: (可选, 范围:1~15个字符)

## /ap_config_romote_list.asp

- title: AP配置模板
- frames: 3
- forms: 1
- links: 0
- asp refs: 6
- goform refs: 1
- frame srcs: /arp_tmp.asp, /wlan_ap_remote_ssid_list.asp, /wlan_ap_remote_ssid_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 基本信息 MAC地址: 备注信息: (范围:0～31个字符) 模板选择 模板选择: 2.4G配置 5G配置

## /ap_info_list.asp

- title: AP Config List
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /ap_online_list.asp

- title: AP Online List
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /wlan_ap_client.asp?basicTab=1

- title: ARP
- frames: 1
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: /wlan_ap_client_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 无线网络接入客户端列表 var inputhtml=""; inputhtml+="<INPUT type=button name=op_selctall id=op_selctall class=button value=全选 onClick=selectall()>"; inputhtml+=""; inputhtml+="<INPUT type=button name=op_del id=op_del class=button value=释放 disabled onClick=delete_clientlist(frmSetup)>"; inputhtml+="<INPUT type=button name=op_refresh id=op_refresh class=button value=刷新 onClick=run_refresh()>"; inputhtml+="<span colSpan=3 class=textCell>&nbsp;&nbsp;&nbsp;&nbsp;自动刷新：</span>"; inputhtml+="<span colspan=3 class='textCell'><select colSpan=3 name=auto_refresh id=auto_refresh onchange=set_refresh1()>"; document.w

## /ap_optimize_list.asp

- title: AP Online List
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /ap_optimize_result.asp

- title: AP Optimization
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var title=""; var tt=ap_result[0].split(';'); if (1 == tt[1]) title = "网络分析结果"; else if (2 == tt[1]) title = "一键优化结果"; else if (3 == tt[1]) title = "自动优化结果"; else if (4 == tt[1]) title = "一键部署结果"; else title = "无线网络优化结果"; document.write("<h2 color='red'><br/>"+title+"</h2>"); 结果统计 成功个数：, 失败个数： 详情 序号 AP 结果 详情 showSuccessResult(); showFailedResult();

## /app_port_trigger.asp

- title: Port TRIGER
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /app_trigger_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 端口触发列表 var htmlboby=""; htmlboby +="<tr>"; htmlboby +="<form name=frmSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby +="<td width=30 valign=top>&nbsp;"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="</TD>"; htmlboby +="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby +="</iframe>"; htmlboby +="<td width=500 valign=top>"; htmlboby +="<TABLE width=100% cellSpacing=0 cellPadding=2 border=0>"; htmlboby +="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; htmlbob

## /app_port_trigger_cfg.asp?datetime=

- title: 端口触发
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 应用名称： (范围:1~15个字符) 触发端口： -- (范围:1~65535) 外来端口： (范围:1~65535) 是否启用： 启用禁用

## /app_trigger_list.asp

- title: PORT Triger
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /app_vServers.asp

- title: Virtual Servers
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /app_vServers_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: DMZ(非管制区) 当一个外来的数据包没有重定向到任何虚拟服务器的时候，那么该数据包将被： 丢弃 重定向到DMZ主机，IP地址为： 虚拟服务器列表 var htmlboby="<tr>"; htmlboby +="<form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby +="<td width=30 valign=top>&nbsp;"; htmlboby +="<input type=hidden name=LANIP>"; htmlboby +="<input type=hidden name=LANMASK>"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="</TD>"; htmlboby +="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby +="</iframe>"; htmlboby +="<td width=500 valign=top>"

## /app_vServers_cfg.asp?datetime=

- title: 虚拟服务器
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 预置设置： 自定义 FTP ISAKMP Email(POP3) Email(SMTP) TELNET WEB(http) 服务名称： (范围:1~15个字符) 外部端口： -- (范围:1~65535) 内部端口： -- (范围:1~65535) 内部服务器IP： 是否启用： 启用禁用

## /app_vServers_list.asp

- title: Virtual service
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /arp.asp

- title: ARP
- frames: 2
- forms: 1
- links: 0
- asp refs: 6
- goform refs: 1
- frame srcs: /arp_tmp.asp, /arp_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 对DHCP分配的地址进行ARP保护(动态绑定) 对DHCP分配的地址进行ARP保护(动态绑定) ARP绑定表 ARP静态绑定功能一般用于静态设置IP环境下的ARP攻击防护，在这种环境下，建议您绑定内网所有的主机。 var htmlboby="<tr>"; htmlboby+="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>" htmlboby+="<td width=10>" htmlboby+="<input type=hidden name=LANIP>" htmlboby+="<input type=hidden name=LANMASK>" htmlboby+="<input type=hidden name=CMD>" htmlboby+="<input type=hidden name=GO>" htmlboby+="<input type=hidden name=param> " htmlboby+="</td>" htmlboby+="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0>" htmlboby+="</iframe>" htmlboby+= "<TABLE cellSpacing=0 cell

## /arp_config.asp?datetime=

- title: ARP绑定
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: IP地址： MAC地址： 描述： (可选, 范围:1~15个字符)

## /arp_list.asp

- title: DHCP STATIC LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /pop_import_ipmac.asp

- title: 从文件中导入arp绑定表
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm?type=ipmaclist
- goform refs: /goform/aspForm?type=ipmaclist
- preview: 从文件中导入ARP绑定表 从文件中导入可以免除您逐条设置的麻烦。

## /arp_search.asp?search_key=

- title: ARP
- frames: 2
- forms: 1
- links: 0
- asp refs: 5
- goform refs: 1
- frame srcs: /arp_tmp.asp, /arp_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: ARP检测 ARP检测可以帮您搜索到当前网段内所有在线的主机，同时系统还会检查是否与已存在的ARP表项有冲突。蓝色条目指表项未绑定；红色条目指表项异常，如：检测到不止一台设备回应了报文或者与静态绑定的有冲突。 扫描网段： 地址范围： － var inputhtml="<INPUT type=button name=op_selctall id=op_selctall class=button value=全选 onClick=selectall()>"; inputhtml+="<INPUT type=button name=op_bind id=op_bind class=middlebutton value=静态绑定 disabled onClick=bindThem()>"; inputhtml+="<INPUT type=button name=op_del id=op_del class=middlebutton value=清除结果 onClick=deleteThem()>"; document.write(inputhtml); document.close(); 关键字: IP地址 MAC地址 状态 document.write("<iframe name='arp_search_frame' id='arp_search_frame' src='arp_sear

## /arp_search_list.asp?date=

- title: DHCP STATIC LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /ap_config_comment_list.asp

- title: AP配置模板
- frames: 3
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: (empty), /wlan_ap_comment_ssid_list.asp, /wlan_ap_comment_ssid_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 基本信息 模板名称: (范围:1～15个字符) 模板描述: (范围:0～31个字符) 2.4G配置 5G配置

## /ap_config_list.asp

- title: IPSec Interface List
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /device_fireware_progress.asp

- title: System Tools - FirmwareP
- frames: 1
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: /device_fireware_background.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: document.write('<BR><BR><BR>'); document.write('<table border=0 height=26 width=60% cellpadding=0 cellspacing=0 align=center>'); document.write('<tr><td align=left valign=top nowrap bgcolor=#7094c0 height=26 width=5%></td>'); document.write('<td bgcolor=#7094c0 height=26 width=50%>&nbsp;</td>'); document.write('<td align=right valign=top nowrap bgcolor=#7094c0 height=26 width=5%></td></tr>'); document.write('<tr><td colspan=3 align=center>'); document.write('<table border=1 height=130 width=100% cellpadding=0 cellspacing=0 bordercolor=#9EA2A5>'); document.write('<tr><td height=100 align=center

## /device_fireware_progress.asp?CHECK_FLAG=1

- title: System Tools - FirmwareP
- frames: 1
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: /device_fireware_background.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: document.write('<BR><BR><BR>'); document.write('<table border=0 height=26 width=60% cellpadding=0 cellspacing=0 align=center>'); document.write('<tr><td align=left valign=top nowrap bgcolor=#7094c0 height=26 width=5%></td>'); document.write('<td bgcolor=#7094c0 height=26 width=50%>&nbsp;</td>'); document.write('<td align=right valign=top nowrap bgcolor=#7094c0 height=26 width=5%></td></tr>'); document.write('<tr><td colspan=3 align=center>'); document.write('<table border=1 height=130 width=100% cellpadding=0 cellspacing=0 bordercolor=#9EA2A5>'); document.write('<tr><td height=100 align=center

## /do_cmd.asp

- title: 结果
- frames: 0
- forms: 1
- links: 0
- asp refs: 6
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: rc=0; go=""; var update = rc&0x0f000000; if (nowait==1 && rc>=0 && (update!=0x0f000000)) gurl(go); else { if (nowait==2 ) setTimeout('to()',1000); op=go.split(";"); if (op.length<2) document.write("<BR><BR><BR>"); if ( nowait!=2 ) { m='<table border=0 height=26 width=340 cellpadding=0 cellspacing=0 align=center><tr><td align=left valign=top nowrap bgcolor=#7094c0 height=26 width=50><img src=tab_l.gif></td><td bgcolor=#7094c0 height=26 width=240>&nbsp;</td><td align=right valign=top nowrap bgcolor=#7094c0 height=26 width=50><img src=tab_r.gif></td></tr><tr><td colspan=3 align=center>'; m+='<tab

## /do_rst.asp

- title: (empty)
- frames: 0
- forms: 0
- links: 0
- asp refs: 0
- goform refs: 0
- preview: 系统重新启动中，请稍候 ...

## /192.168.1.1/home.asp

- error: Request failed with status code 400

## /st_restore.asp

- error: Request failed with status code 400

## /dhcp_static_config.asp?datetime=

- title: DHCP静态绑定
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 客户端MAC： 客户端IP： 客户描述： (可选, 范围:1~15个字符)

## /dhcp_staticlist.asp

- title: DHCP STATIC LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /pop_import_dhcp.asp

- title: 从文件中导入DHCP静态表
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm?type=dhcplist
- goform refs: /goform/aspForm?type=dhcplist
- preview: 从文件中导入DHCP静态表 从文件中导入可以免除您逐条设置的麻烦。

## /dhcpd_client_list.asp

- title: DHCPD CLIENT LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /dhcpd_vlan_config.asp?datetime=

- error: Request failed with status code 400

## /dhcpd_vlan_list.asp

- title: DHCP SERVER LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /fw_inboundrule_cfg.asp?datetime=

- error: Request failed with status code 400

## /fw_inboundrule_list.asp

- title: 入站通信规则表
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /fw_outboundrule_cfg.asp?datetime=

- error: Request failed with status code 400

## /fw_outboundrule_list.asp

- title: 出站通信规则表
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /ip_monitor.asp

- title: Advanced Status
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 0
- frame srcs: /flow_polling1.asp
- form actions: (empty)
- preview: (empty)

## /ip_statistics.asp

- title: FLUX_statistics
- frames: 0
- forms: 1
- links: 0
- asp refs: 6
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: IP流量统计 统计状态: 启用IP流量统计 查看模式： 比特模式 包模式 IP选择: var count1=datelist.length; for(var ip_num=0;ip_num<count1 && ip_num<5;ip_num++) { var inputhtml4=""; var datelist1=datelist[ip_num].split(";"); if(ip_num == 0) { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+ip_num+" onClick=restart() checked>&nbsp;&nbsp;"+datelist1[0]+"&nbsp;&nbsp;"; } else { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+ip_num+" onClick=restart() >&nbsp;&nbsp;"+datelist1[0]+"&nbsp;&nbsp;"; } document.write(inputhtml4); document.close(); } 在线主机

## /ip_statistics.asp?sort_turn=

- title: FLUX_statistics
- frames: 0
- forms: 1
- links: 0
- asp refs: 6
- goform refs: 1
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: IP流量统计 统计状态: 启用IP流量统计 查看模式： 比特模式 包模式 IP选择: var count1=datelist.length; for(var ip_num=0;ip_num<count1 && ip_num<5;ip_num++) { var inputhtml4=""; var datelist1=datelist[ip_num].split(";"); if(ip_num == 0) { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+ip_num+" onClick=restart() checked>&nbsp;&nbsp;"+datelist1[0]+"&nbsp;&nbsp;"; } else { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+ip_num+" onClick=restart() >&nbsp;&nbsp;"+datelist1[0]+"&nbsp;&nbsp;"; } document.write(inputhtml4); document.close(); } 在线主机

## /port_statistics.asp?basicTab=1

- title: FLUX_statistics
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /port_monitor.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 端口流量统计 查看模式: 比特模式 包模式 端口选择: var count1=port_stat.length; for(var port_num=0;port_num<count1;port_num++) { var inputhtml4=""; if(port_num == 0) { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+port_num+" onClick=restart() checked >&nbsp;&nbsp;"+port_stat[port_num][0]+"&nbsp;&nbsp;"; } else { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+port_num+" onClick=restart() >&nbsp;&nbsp;"+port_stat[port_num][0]+"&nbsp;&nbsp;"; } document.write(inputhtml4); document.close(); } 禁止 5 10 15 20 25 30 35 40 45 50 55 60 秒

## /ipqos_limit_channel.asp

- title: qos application
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipqos_limit_channel_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 限制通道管理 启用限制通道： 建议：需要进行抑制的报文，如大流量P2P下载报文，请选择从本通道发送。 每接口上行流量上限： Mbps(范围:0.001~1000, 支持小数点后三位数字) 每接口下行流量上限： Mbps(范围:0.001~1000, 支持小数点后三位数字) 端口选择列表 var htmlboby="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby +="<table border=0><tr><td colspan=4 valign=top>&nbsp;"; htmlboby +="<tr>"; htmlboby +="<td width=30>&nbsp;"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="</td>"; htmlboby +="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby +="<td wid

## /ipqos_limit_channel_cfg.asp?datetime=

- title: 限制通道端口
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 应用名称： (可选, 范围:1~15个字符) 端口号： (范围:1~65535, 多个端口请用","号隔开)

## /ipqos_limit_channel_list.asp

- title: 限制通道配置
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /ipqos_natconn.asp

- title: QOS_nat
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipqos_natconn_list.asp
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; if (pos !=-1) { var start=pos+8; var end=allcookies.length; var value=allcookies.substring(start,end); qoscfgmode=Number(value); } else { qoscfgmode=0; } if (qoscfgmode==0) { //menu_navigation("arrIpConnet","arrIpConnet",1) //buildNavigatorTab(arrIpConnet, 1) } else { //menu_navigation("arrDiffServQos","arrDiffServQos",5) //buildNavigatorTab(arrDiffServQos, 5) } 网络连接限数 启用网络连接限数 注意：表项按序号顺序匹配，先匹配先生效。 var htmlboby="<tr><form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby+="<td width=30>&nbsp;"; htmlboby+="<td width=530>"; htmlboby+="<TABLE cell

## /ipqos_natconn_cfg.asp?datetime=

- title: 网络连接限数
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 表项序号： IP起始地址： IP结束地址： 每IP网络连接数上限： (范围:0~10000) 描述： (可选, 范围:1~15个字符)

## /ipqos_natconn_list.asp

- title: qosnat限制表
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /ipqos_natconn_vlan.asp

- title: VLAN_QOS_nat
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipqos_natconn_vlan_list.asp
- form actions: (empty)
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; VLAN网络连接限数 启用VLAN网络连接限数 注意：表项按序号顺序匹配，先匹配先生效。 关键字: VLAN接口 描述 var htmlboby = "<tr><form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby += "<td width=30>&nbsp;"; htmlboby += "<td width=530>"; htmlboby += "<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby += "<tr><td width=530 colSpan=3 align=center>"; htmlboby += "<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby += "<table border=0>"; htmlboby += "<TR id=qosip_priority>"; htmlboby += "<TD width=150 class=nameTextCell>表项序号：</TD>"; htmlboby += "<TD w

## /ipqos_natconn_vlan_cfg.asp?datetime=

- error: Request failed with status code 400

## /ipqos_natconn_vlan_list.asp

- title: VLAN_qosnat限制表
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /ipqos_private_channel.asp

- title: qos application
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipqos_private_channel_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 绿色通道管理 启用绿色专用通道： 建议：需要保证时延的交互性应用报文，如游戏类报文，请选择从本通道发送。 注意：请勿将绿色通道带宽设置过大，以免对普通流量产生影响! 每接口上行流量上限： Mbps(范围:0.001~1000, 支持小数点后三位数字) 每接口下行流量上限： Mbps(范围:0.001~1000, 支持小数点后三位数字) 启用数据包长度选择，数据包长度小于 128 64 192 256 字节 启用端口选择 关键字: 端口号 应用名称 var htmlboby="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby +="<table border=0><tr><td colspan=4 valign=top>&nbsp;"; htmlboby +="<tr>"; htmlboby +="<td width=30>&nbsp;"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="</td>"; htmlboby +="<iframe

## /ipqos_private_channel_cfg.asp?datetime=

- title: 绿色通道端口
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 应用名称： (可选, 范围:1~15个字符) 端口号： (范围:1~65535, 多个端口请用","号隔开)

## /ipqos_private_channel_list.asp

- title: 限制通道表
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /ipqos_rate_limit.asp

- title: QOS_ip
- frames: 1
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: /ipqos_rate_limit_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; IP流量限制 启用IP流量限制 允许每IP通道借用空闲的带宽 每IP通道只能使用预设的带宽 注意：表项按序号顺序匹配，先匹配先生效。 var htmlboby="<tr>"; htmlboby += "<form name=fomSetup method=POST action='/goform/aspForm' target='hf'>"; htmlboby += "<td width=5>&nbsp;"; htmlboby += "<iframe name='hf' src='arp_tmp.asp' width=0 height=0></iframe>"; htmlboby += "<td width=510 valign=top>"; htmlboby += "<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby += "<TR><td width=510 colSpan=3 align=center>"; htmlboby += "<table border=0>"; htmlboby += "<TR id=qosip_priority>"; htmlboby += "<TR class="+"textCell"+" id=qosip_prio

## /ipqos_rate_limit_list.asp

- title: qosip限制表
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /ipsec_wizard.asp?dateTime=

- title: VPN 向导
- frames: 1
- forms: 4
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: (empty), (empty), (empty), /goform/aspForm
- goform refs: /goform/aspForm
- preview: VPN向导： [1] [2] [3] [4] 安全策略名称 用来标识新创建的安全策略以及对应的IKE对等体，您可以按照自己的意愿去命名。 预共享密钥(PSK) 是双方设备用来协商建立VPN的关键材料，双方的配置必须要保持一致。 安全策略名称： (范围:1~16个字符) 预共享密钥(PSK)： (范围:1~128个字符) VPN向导： [1] [2] [3] [4] 对端地址 是指对端设备的网络地址，可以是对端接口对应的IP地址，也可以是对端的域名。如果对端是动态拨号，并且有合法的域名，建议设置为对端的域名，其他情况请设置为对端的接口IP。 对端子网IP/掩码 是指对端需要进行VPN数据通信的LAN内子网网段信息，此处配置的信息请和对端VPN配置的本地子网保持一致。 对端地址： (对端接口IP或域名) 对端子网IP/掩码： / VPN向导： [1] [2] [3] [4] 协商模式 是双方设备协商密钥时采用的模式，需保持一致。选择为野蛮模式时，需要注意双方的ID类型要保持一致，如果ID类型为NAME时，需要输入双方的ID参数,并且要保证ID的对应关系。主模式一般使用在点对点组网中，野蛮模式一般使用在一个中心多个分支的组网中。如果双方设备之间有NAT设备，建议使用野蛮模式。 协商模式： 主模式 野蛮模式 VPN向导： [1] [2] [3] [4] 注意: 请确定对端设备上的VPN配置

## /doping.asp?HOST=

- title: (empty)
- frames: 0
- forms: 0
- links: 0
- asp refs: 0
- goform refs: 0
- preview: (empty)

## /dotrace.asp?HOST=

- title: (empty)
- frames: 0
- forms: 0
- links: 0
- asp refs: 0
- goform refs: 0
- preview: (empty)

## /maintain_monitor.asp

- title: Advanced Status
- frames: 1
- forms: 0
- links: 0
- asp refs: 1
- goform refs: 0
- frame srcs: /maintain_polling.asp
- preview: (empty)

## /maintain_logs.asp?max_row=

- title: System Tools - Logs
- frames: 0
- forms: 1
- links: 0
- asp refs: 5
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 日志信息 提示：点击日志信息的各属性标题，可进行排序；双击日志表项，可查看该日志详细信息和操作建议。 自动刷新： var j = set_interval_time.length; for (var i = 0; i < j; i++) { if (set_interval_time[i] != refresh_interval) { if (set_interval_time[i] == '0') { document.write('<option value=' + set_interval_time[i] + '>' + "禁止"); } else { document.write('<option value=' + set_interval_time[i] + '>' + set_interval_time[i]); } } else { if (set_interval_time[i] == '0') { document.write('<option value=' + set_interval_time[i] + ' selected>' + "禁止"); } else { document.write('<option value=' + set_interval_time[i] + ' selected>' + set_interval_time[i]); } 

## /maintain_logs.asp?search_key=

- title: System Tools - Logs
- frames: 0
- forms: 1
- links: 0
- asp refs: 5
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 日志信息 提示：点击日志信息的各属性标题，可进行排序；双击日志表项，可查看该日志详细信息和操作建议。 自动刷新： var j = set_interval_time.length; for (var i = 0; i < j; i++) { if (set_interval_time[i] != refresh_interval) { if (set_interval_time[i] == '0') { document.write('<option value=' + set_interval_time[i] + '>' + "禁止"); } else { document.write('<option value=' + set_interval_time[i] + '>' + set_interval_time[i]); } } else { if (set_interval_time[i] == '0') { document.write('<option value=' + set_interval_time[i] + ' selected>' + "禁止"); } else { document.write('<option value=' + set_interval_time[i] + ' selected>' + set_interval_time[i]); } 

## /maintain_logs_history.asp

- title: System Tools - Logs
- frames: 0
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 本地保存日志信息 提示：点击日志信息的各属性标题，可进行排序；双击日志表项，可查看该日志详细信息和操作建议。 查询项： 日期 信息级别 信息来源 信息内容 关键字： 第 1 页/共 1 页 共 0 条记录 每页 行 自动刷新： var j = set_interval_time.length; for (var i = 0; i < j; i++) { if (set_interval_time[i] != refresh_interval) { if (set_interval_time[i] == '0') { document.write('<option value=' + set_interval_time[i] + '>' + "禁止"); } else { document.write('<option value=' + set_interval_time[i] + '>' + set_interval_time[i]); } } else { if (set_interval_time[i] == '0') { document.write('<option value=' + set_interval_time[i] + ' selected>' + "禁止"); } else { document.write('<option value=' + set_in

## /maintain_logs_suggest.asp

- title: 日志详细信息
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 信息日期： 信息级别： 信息来源： 信息内容： 处理建议：

## /selfcheck_detect.asp?detect_times=

- title: (empty)
- frames: 0
- forms: 0
- links: 0
- asp refs: 0
- goform refs: 0
- preview: (empty)

## /selfcheck_report.asp

- title: 设备自检报告
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 0
- form actions: (empty)
- preview: 设备信息 document.write(setbaseinfo()); 网络信息 document.write(setnetinfo()); 系统安全 document.write(setsecinfo()); document.write(setdetectinfo());

## /flow_polling2.asp

- title: polling
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /dotcpdump.asp

- title: (empty)
- frames: 0
- forms: 0
- links: 0
- asp refs: 0
- goform refs: 0
- preview: (empty)

## /dotcpdump.asp?ctrl=

- title: (empty)
- frames: 0
- forms: 0
- links: 0
- asp refs: 0
- goform refs: 0
- preview: (empty)

## /maintain_vlan_status.asp?lan_item=

- title: LAN Info
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 0
- form actions: (empty)
- preview: VLAN状态 show_ip_info(); VLAN信息 show_phy_para();

## /maintain_wan_status.asp?wan_item=

- title: WAN Info
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: show_ip_interface_info(); show_atm_para(); show_port_detail_info();

## /port_monitor.asp

- title: Advanced Status
- frames: 1
- forms: 0
- links: 0
- asp refs: 1
- goform refs: 0
- frame srcs: /port_polling.asp
- preview: (empty)

## /port_statistics.asp

- title: FLUX_statistics
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /port_monitor.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 端口流量统计 查看模式: 比特模式 包模式 端口选择: var count1=port_stat.length; for(var port_num=0;port_num<count1;port_num++) { var inputhtml4=""; if(port_num == 0) { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+port_num+" onClick=restart() checked >&nbsp;&nbsp;"+port_stat[port_num][0]+"&nbsp;&nbsp;"; } else { inputhtml4+="<input name="+"show_option1"+" id="+"show_option1"+" type="+"radio"+" value="+port_num+" onClick=restart() >&nbsp;&nbsp;"+port_stat[port_num][0]+"&nbsp;&nbsp;"; } document.write(inputhtml4); document.close(); } 禁止 5 10 15 20 25 30 35 40 45 50 55 60 秒

## /blist.asp

- title: 黑名单用户
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /protect_limit.asp

- title: ARP
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- frame srcs: /blist.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; 异常主机流量防护 开启异常主机流量防护功能后，可以保证设备受到异常流量攻击时仍可正常工作。为了更准确的区分流量的合法性，建议开启报文源认证页面的相关功能。下挂路由器的流量不在异常流量防护功能处理范围之内。 启用异常主机流量防护功能，设置异常流量阈值为Mbps(必选，1~100Mbps)，防护等级： 高：流量超过设定的阈值，将异常的主机添加到攻击列表，生效时间 5分钟 30分钟 12小时 中：流量超过设定的阈值，将主机上行流量控制在阈值范围内 低：流量超过设定的阈值，仅记录日志，仍然允许其访问本设备和Internet 如果某台主机的MAC地址在如下攻击列表中，那么这台主机将被阻断一段时间，在这个时间段内主机将不能访问本设备和Internet，你也可以将其选中，并通过"删除"按钮将其从列表中删除。 var inputhtml="<INPUT type=button name=st_selctall id=st_selctall class=button value=全选 onClick=selectall()>"; inputhtml+="<INPUT type=button name=st_new id=st_new class=button value=刷新 onClick=getrefresh()>"; inputhtml+="<

## /route_policy_cfg.asp?datetime=

- title: 策略路由配置
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 表项序号： 协议类型： 协议号 IP ICMP TCP UDP 源端口： (范围:1~65535) 源IP地址段： 目的端口： (范围:1~65535) 目的IP地址段： 出接口： var j = outintname.length; document.write('<option value=' + "请选择" + '>' + "请选择"); for (var i = 0; i < j; i++) { if (outintname[i] != "") { document.write('<option value=' + outintname[i] + '>' + outintname[i]); } } 强制 生效时间： -- 日 一 二 三 四 五 六 是否启用：启用禁用 描述： (可选, 范围:1~15个字符)

## /route_policy_list.asp

- title: 策略路由表
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /route_policy_route.asp

- title: 策略路由
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /route_policy_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; 策略路由表 var htmlboby=""; htmlboby +="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby +="<td width=30>&nbsp;"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="</td>"; htmlboby +="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby +="</iframe>"; htmlboby +="<td width=500 valign=top>"; htmlboby +="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby +="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; htmlboby 

## /route_static.asp

- title: Static Router
- frames: 2
- forms: 1
- links: 0
- asp refs: 6
- goform refs: 1
- frame srcs: /arp_tmp.asp, /route_table_view.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 静态路由表 关键字: 描述 目的地址 子网掩码 下一跳地址 出接口 var htmlboby="<tr>"; htmlboby+="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=nowait value=1>"; htmlboby+="<input type=hidden name=GO value='2;route_static.asp'>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby+="</iframe>"; htmlboby+="<td width=500 valign=top>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby+="<tr class=spaceLine><TD colspan=3 clas

## /route_table.asp

- title: 路由表
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /route_table_config.asp?datetime=

- title: 静态路由配置
- frames: 1
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 目的地址： 子网掩码： 下一跳地址： 出接口： var j = intname.length; document.write('<option value=' + "请选择" + '>' + "请选择"); for (var i = 0; i < j; i++) { if (intname[i] != "") { document.write('<option value=' + intname[i] + '>' + intname[i]); } } 描述： (可选, 范围:1~15个字符)

## /route_table_view.asp

- title: 源路由表
- frames: 0
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /static_dns_server.asp

- title: STATIC DNS SERVER
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /static_dns_server_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 静态域名设置 var htmlboby="<form name=fomSetup action='/goform/aspForm' method=post target='hf'>"; htmlboby+="<td width=10>&nbsp;"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=tblIndex>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="</td>"; htmlboby+="<iframe name="+"hf"+" src="+"arp_tmp.asp"+" width=0 height=0>"; htmlboby+="</iframe>"; htmlboby+="<td width=500 covalign=top>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%> "; htmlboby+="<TR ><TD width=120 class=nameTextCell>域名：</TD><TD width=30>&n

## /static_dns_server_cfg.asp?datetime=

- title: STATIC DNS SERVER
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 域名： (范围:1~63个字符) IP： 描述： (可选, 范围:1~15个字符)

## /static_dns_server_list.asp

- title: DNS RELAY HOSTNAME
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /switch_home.asp?switch_sn=

- title: (empty)
- frames: 0
- forms: 0
- links: 0
- asp refs: 5
- goform refs: 0
- preview: (empty)

## /ike_peer_config.asp?dateTime=

- title: IKE对等体
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 对等体名称： (范围:1~16个字符) 对端地址： (IP 或 域名) 协商模式： 主模式 野蛮模式 预共享密钥(PSK)： (范围:1~128个字符) 生命周期： 秒(范围:60~604800秒, 缺省值:28800) DPD： 开启 关闭 DPD周期： 秒(范围:1~60秒, 缺省值:10) DPD超时时间： 秒(范围:1~300秒, 缺省值:30)

## /ike_peer_list.asp

- title: IKE PROPSOAL RULES
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /vpn_ike_peer.asp

- title: IKE PEER
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ike_peer_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: // // //buildNavigatorTab(arrIKE, 3) // // 对等体 对等体的配置修改后，需要重新启用(先禁用再启用)引用该对等体的IPSEC安全策略或重新使能IPSEC功能，新的配置才能生效。 var htmlboby="<FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<input type=hidden name=peer_id_type id=peer_id_type value=0>"; htmlboby+="<td width=30>&nbsp;<td width=600 valign=top>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=10

## /ike_proposal_config.asp?datetime=

- title: IKE安全提议
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 安全提议名称： (范围:1~16个字符) IKE验证算法： MD5 SHA1 IKE加密算法： DES 3DES AES128 AES192 AES256 IKE DH组： DH1 modp768 DH2 modp1024 DH5 modp1536 DH14 modp2048

## /ike_proposal_list.asp

- title: IKE PROPSOAL RULES
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /vpn_ike_proposal.asp

- title: IKE PROPOSAL
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ike_proposal_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: // // //buildNavigatorTab(arrIKE, 2) // // 安全提议 安全提议的配置修改后，需要重新启用(先禁用再启用)引用该安全提议的IPSEC安全策略或重新使能IPSEC功能，新的配置才能生效。 var htmlboby=""; htmlboby+="<FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<td width=30>&nbsp;<td width=500 valign=top>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby+="<tr class=spaceLine><TD colspan=3 class=s

## /ipsec_intf_config.asp

- title: 虚接口
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 虚接口名称： 请选择 ipsec0 ipsec1 ipsec2 ipsec3 ipsec4 ipsec5 ipsec6 ipsec7 ipsec8 ipsec9 描述：

## /ipsec_intf_list.asp

- title: IPSec Interface List
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /vpn_ipsec_intf.asp

- title: IPSec INTERFACE
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipsec_intf_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: // //buildNavigatorTab(arrIKE, 1) // 虚接口 虚接口的配置修改后，需要重新启用(先禁用再启用)引用该虚接口的IPSEC安全策略或重新使能IPSEC功能，新的配置才能生效。 var htmlboby="<tr><FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="<input type=hidden name=refcnt id=refcnt value=0>"; htmlboby +="<td width=30>&nbsp;<td width=600 valign=top> "; htmlboby +="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby +="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; 

## /ipsec_policy_config.asp?dateTime=

- title: IPSec安全策略
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 安全策略名称： (范围:1~16个字符) 是否启用： 启用 禁用 本地子网IP/掩码： / 对端子网IP/掩码： / 协商类型： IKE协商 手动模式

## /ipsec_policy_list.asp

- title: IPSec POLICY RULES
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /vpn_ipsec_policy.asp

- title: IPSec安全策略
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipsec_policy_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: // // //buildNavigatorTab(arrIKE, 5) // // IPSec设置 启用IPSec功能 安全策略 虚接口、IKE安全提议、IKE对等体和IPSEC安全提议的配置都修改完成后，只需要重新启用(先禁用再启用)相关的IPSEC安全策略一次或重新使能IPSEC功能一次，新的配置就能生效；另外，修改IPSEC安全策略的配置也能使新的配置生效。 var htmlboby=""; htmlboby+="<FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<td width=30>&nbsp;<td width=800 valign=top>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 bor

## /ipsec_proposal_config.asp?dateTime=

- title: IPSec安全提议
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 安全提议名称： (范围:1~31个字符) 安全协议类型： AH ESP AH+ESP

## /ipsec_proposal_list.asp

- title: IPSec PROPOSAL RULES
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /vpn_ipsec_proposal.asp

- title: IPSec安全提议
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /ipsec_proposal_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: // // //buildNavigatorTab(arrIKE, 4) // // 安全提议 安全提议的配置修改后，需要重新启用(先禁用再启用)引用该安全提议的IPSEC安全策略或重新使能IPSEC功能，新的配置才能生效。 var htmlboby="</TR>"; htmlboby+="<tr><FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby+="<input type=hidden name=CMD>"; htmlboby+="<input type=hidden name=GO>"; htmlboby+="<input type=hidden name=param>"; htmlboby+="<td width=30>&nbsp;<td width=600 valign=top>"; htmlboby+="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby+="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby+="<tr class=spaceLine><TD colspan=

## /vpn_l2tp_lns_user.asp

- title: VPN_L2TP_Settings - USER
- frames: 1
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- frame srcs: /vpn_l2tp_lns_user_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; LNS用户设置 var htmlboby="<tr><FORM method=post name=fomSetup action='/goform/aspForm' target='hf'>"; htmlboby +="<input type=hidden name=CMD>"; htmlboby +="<input type=hidden name=GO>"; htmlboby +="<input type=hidden name=param>"; htmlboby +="<input type=hidden name=refcnt id=refcnt value=0>"; htmlboby +="<td width=30>&nbsp;<td width=600 valign=top> "; htmlboby +="<iframe name='hf' src="+"arp_tmp.asp"+" width=0 height=0> </iframe>"; htmlboby +="<TABLE cellSpacing=0 cellPadding=2 border=0 width=100%>"; htmlboby +="<tr class=spaceLine><TD colspan=3 class=spaceLine>"; htmlbo

## /vpn_l2tp_lns_user_config.asp?datetime=

- title: VPN_L2TP_Settings - USER_CONFIG
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 用户名： (范围:1~31个字符) 密码： (范围:1~31个字符) 状态： 启用禁用

## /vpn_l2tp_lns_user_list.asp

- title: VPN_L2TP_Settings - LNS_USER
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /vpn_l2tp_lns_tunnel_list.asp

- title: VPN_L2TP_Settings - TUNNEL_LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /maintain_maintenance.asp?refresh=yes

- title: System Tools - Maintenance
- frames: 0
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 系统自检 单击‹开始›按钮，将对设备当前的运行和配置情况进行检查，反馈设备配置是否合理及设备运行是否正常等信息。 var htmlboby="<table class=globtable ><tr><td colSpan=4>&nbsp;"; var htmlboby="<tr><form name=fomSetup method=POST>"; htmlboby+="<td width=15>&nbsp;"; htmlboby+="<td width=500>"; htmlboby+="<TABLE width=100% border=0 cellPadding=2 cellSpacing=0>"; htmlboby+="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&n

## /wlan_ac_client_list.asp

- title: DHCPD CLIENT LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /switch_basic_info.asp

- title: Title
- frames: 0
- forms: 1
- links: 1
- asp refs: 0
- goform refs: 2
- form actions: /goform/aspForm
- goform refs: /goform/aspForm, /goform/aspForm?switch_sn=
- preview: 设备信息 设备型号: MAC地址: IP地址: 序列号: 软件版本: 工作模式: 运行时间: 备注: （范围:0~31个字符） PoE信息 端口信息

## /switch_basic_set.asp

- title: Title
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 工作模式设置 请选择交换机的工作模式: if( 0 == is_ms_switch()) { document.write('<option value=0>标准交换'); document.write('<option value=1>端口隔离'); document.write('<option value=2>汇聚上联'); document.write('<option value=3>网络克隆'); } else { document.write('<option value=4>监控模式'); document.write('<option value=0>标准交换'); document.write('<option value=1>端口隔离'); document.write('<option value=2>汇聚上联'); } 环路检测 请选择是否开启环路检测（开启后，处于环路状态的端口会被抑制）： 关闭 开启 MAC地址查询 请输入要查询的MAC地址（根据MAC地址查找对应的端口）:

## /switch_port_set.asp

- title: Title
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 端口开关 提示: 一次最多可以设置8个端口 端口开关： 请选择 关闭 开启 风暴抑制 上行口（Uplink口）： 不抑制 低 中 高 下行口： 不抑制 低 中 高

## /switch_system_factory.asp

- title: Title
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 恢复到出厂设置 单击‹复原›按钮，当前的所有设置都将恢复到出厂时的初始状态，恢复完成后设备将自动重启。

## /guide.asp

- title: 欢迎使用配置向导
- frames: 0
- forms: 2
- links: 1
- asp refs: 2
- goform refs: 1
- form actions: (empty), /goform/aspForm
- goform refs: /goform/aspForm
- preview: 欢迎使用新华三路由器 客服邮箱： service@h3c.com 扫码关注： 服务微信号 var width = 780; var height = 580; if (true == checkMobile()) { width = parseInt(document.body.scrollWidth/78)*78; height = parseInt(height*width/780); } document.write('<td width=100% align=center>'); document.write('<iframe id=guide_frame frameborder=0 width=', width, 'px height=', height, 'px border=0 align=center scrolling=no></iframe>'); document.write('<TR align=center><TD width=100% height=15%>');

## /home.asp?cur_page=

- title: H3C M50 系统管理
- frames: 6
- forms: 0
- links: 0
- asp refs: 20
- goform refs: 0
- frame srcs: (empty), /title.asp, /menu_admin.asp, /maintain_navigation.asp, /bottom.asp, (empty)
- preview: (empty)

## /device_fireware_background.asp

- title: 隐藏页面(提交进度)
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /acl_mac_filter_list.asp?refreshParent=1

- title: ACL MAC LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /acl_mac_filter_list.asp?position=

- title: ACL MAC LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /acl_service_type_cfg.asp

- title: 服务类型配置
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 服务类型： 协议类型： ALL TCP UDP 目的端口范围： -- (范围:1~65535)

## /pop_import_urlfilter.asp

- title: 从文件中导入站点过滤表
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm?type=urlfilter
- goform refs: /goform/aspForm?type=urlfilter
- preview: 从文件中导入网站过滤表 从文件中导入可以免除您逐条设置的麻烦。

## /ap_online_manage.asp?basicTab=1

- title: AP Online Management
- frames: 1
- forms: 1
- links: 0
- asp refs: 5
- goform refs: 1
- frame srcs: /ap_online_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: var mypattern = pattern; AP统计信息 设备最大支持AP数量：document.write(ac_support_panel_ap_max_num);； 当前已接入AP数量：document.write(count_panel_ap_num()); 在线AP列表 在线AP列表中，红色条目指表项异常，如：检测到AP的状态显示为版本升级异常或配置同步异常。当需要重新发起版本升级或配置同步时，需选择该AP并点击‹版本升级›按钮或‹配置同步›按钮。 按关键字过滤： AP型号 IP地址 AP版本号 MAC 状态 配置模板 信道 5G信道 AP客户端数量 备注 关键字： 自动刷新(秒)： 禁止 5 10 15 20 25 30 35 40 45 50 55 60 第 1 页/共 1 页 共 0 条记录 每页 行

## /wlan_ap_remote_ssid_list.asp

- title: wlan_ap_ssid LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /wlan_ap_ssid_config.asp?datetime=

- title: SSID配置
- frames: 1
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- frame srcs: arp_tmp.htm
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 启用SSID SSID名称： (范围:1~31个字符) 加密方式： 不加密 WPA-PSK/WPA2-PSK加密 WPA2-PSK/WPA3-PSK加密 高级设置

## /wlan_ap_client.asp

- title: ARP
- frames: 1
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: /wlan_ap_client_list.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 无线网络接入客户端列表 var inputhtml=""; inputhtml+="<INPUT type=button name=op_selctall id=op_selctall class=button value=全选 onClick=selectall()>"; inputhtml+=""; inputhtml+="<INPUT type=button name=op_del id=op_del class=button value=释放 disabled onClick=delete_clientlist(frmSetup)>"; inputhtml+="<INPUT type=button name=op_refresh id=op_refresh class=button value=刷新 onClick=run_refresh()>"; inputhtml+="<span colSpan=3 class=textCell>&nbsp;&nbsp;&nbsp;&nbsp;自动刷新：</span>"; inputhtml+="<span colspan=3 class='textCell'><select colSpan=3 name=auto_refresh id=auto_refresh onchange=set_refresh1()>"; document.w

## /wlan_ap_client_list.asp

- title: DHCPD CLIENT LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /wlan_ap_comment_ssid_list.asp

- title: wlan_ap_ssid LIST
- frames: 0
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: (empty)

## /gw_version_manage.asp

- title: System Tools - Firmware
- frames: 1
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 4
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm?type=apversion
- goform refs: /goform/aspForm?type=apversion, /goform/aspForm?type=apversion&, /goform/aspForm?type=delapversion, /goform/aspForm?type=remoteupgrade
- preview: AP版本信息 本地管理 上传本地下载好的AP版本，上传的版本会显示在AP版本信息中。 注意： 在上传软件版本期间，请不要断电。

## /wizard.asp?showalert=no

- error: Request failed with status code 400

## /flow_polling1.asp

- title: polling
- frames: 0
- forms: 0
- links: 0
- asp refs: 0
- goform refs: 0
- preview: (empty)

## /ipqos_limit_channel_cfg.asp

- title: 限制通道端口
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 应用名称： (可选, 范围:1~15个字符) 端口号： (范围:1~65535, 多个端口请用","号隔开)

## /ipqos_natconn_cfg.asp

- title: 网络连接限数
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 表项序号： IP起始地址： IP结束地址： 每IP网络连接数上限： (范围:0~10000) 描述： (可选, 范围:1~15个字符)

## /ipqos_natconn_vlan_cfg.asp

- error: Request failed with status code 400

## /ipqos_private_channel_cfg.asp

- title: 绿色通道端口
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 应用名称： (可选, 范围:1~15个字符) 端口号： (范围:1~65535, 多个端口请用","号隔开)

## /ipqos_rate_limit_cfg.asp

- title: IP流量限速
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 表项序号： 受限地址类型： IP地址范围 IP网段 起始/结束IP地址： - IP地址/子网掩码： / 带宽共享方式： 独占 共享 限速接口： //if(real_wan_num >= 2) { for (var i = 1; i <= real_wan_num; i++) { document.write('<OPTION VALUE='+i+'>'+ sz_wan[i-1] +''); } } 限速方向： 上行限速 下行限速 双向限速 上行流量上限： Kbps(范围:1~100000) 下行流量上限： Kbps(范围:1~100000) 生效时间： -- 日 一 二 三 四 五 六 描述： (可选, 范围:1~15个字符)

## /maintain_polling.asp

- title: polling
- frames: 0
- forms: 0
- links: 0
- asp refs: 1
- goform refs: 0
- preview: (empty)

## /maintain_logs_history.asp?search_key=

- title: System Tools - Logs
- frames: 0
- forms: 1
- links: 0
- asp refs: 4
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 本地保存日志信息 提示：点击日志信息的各属性标题，可进行排序；双击日志表项，可查看该日志详细信息和操作建议。 查询项： 日期 信息级别 信息来源 信息内容 关键字： 第 1 页/共 1 页 共 0 条记录 每页 行 自动刷新： var j = set_interval_time.length; for (var i = 0; i < j; i++) { if (set_interval_time[i] != refresh_interval) { if (set_interval_time[i] == '0') { document.write('<option value=' + set_interval_time[i] + '>' + "禁止"); } else { document.write('<option value=' + set_interval_time[i] + '>' + set_interval_time[i]); } } else { if (set_interval_time[i] == '0') { document.write('<option value=' + set_interval_time[i] + ' selected>' + "禁止"); } else { document.write('<option value=' + set_in

## /port_polling.asp

- title: polling
- frames: 0
- forms: 0
- links: 0
- asp refs: 0
- goform refs: 0
- preview: (empty)

## /route_table_config.asp?position=

- title: 静态路由配置
- frames: 1
- forms: 1
- links: 0
- asp refs: 3
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 目的地址： 子网掩码： 下一跳地址： 出接口： var j = intname.length; document.write('<option value=' + "请选择" + '>' + "请选择"); for (var i = 0; i < j; i++) { if (intname[i] != "") { document.write('<option value=' + intname[i] + '>' + intname[i]); } } 描述： (可选, 范围:1~15个字符)

## /switch_basic_info.asp?switch_sn=

- title: Title
- frames: 0
- forms: 1
- links: 1
- asp refs: 0
- goform refs: 2
- form actions: /goform/aspForm
- goform refs: /goform/aspForm, /goform/aspForm?switch_sn=
- preview: 设备信息 设备型号: MAC地址: IP地址: 序列号: 软件版本: 工作模式: 运行时间: 备注: （范围:0~31个字符） PoE信息 端口信息

## /switch_menu_admin.asp

- title: Switch Menu
- frames: 0
- forms: 1
- links: 5
- asp refs: 0
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 系统监控 基本信息 系统配置 基本设置 if (poe_support == "1") { document.write('<li><a href="#none" name=arrPortPoeConfig>端口配置</a></li>'); } else { document.write('<li><a href="#none" name=arrPortNoPoeConfig>端口配置</a></li>'); } 系统设置

## /switch_title.asp?switch_sn=

- title: Title
- frames: 0
- forms: 0
- links: 1
- asp refs: 0
- goform refs: 0
- preview: (empty)

## /ike_proposal_config.asp

- title: IKE安全提议
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 安全提议名称： (范围:1~16个字符) IKE验证算法： MD5 SHA1 IKE加密算法： DES 3DES AES128 AES192 AES256 IKE DH组： DH1 modp768 DH2 modp1024 DH5 modp1536 DH14 modp2048

## /ipsec_proposal_config.asp

- title: IPSec安全提议
- frames: 1
- forms: 1
- links: 0
- asp refs: 1
- goform refs: 1
- frame srcs: /arp_tmp.asp
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 安全提议名称： (范围:1~31个字符) 安全协议类型： AH ESP AH+ESP

## /guide_set.asp?guide_page=1

- title: 欢迎使用配置向导
- frames: 0
- forms: 1
- links: 0
- asp refs: 2
- goform refs: 1
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: if (canvas_support == true) document.write("<canvas id=progress_1 width=40px height=520px ></canvas>"); else document.write("<canvas id=progress_1 style='width:40px;height:520px;'></canvas>"); WAN口设置 LAN口设置 无线网络设置 登录密码设置 帮助： 静态地址：手动为WAN接口设置IP地址和子网掩码。 动态地址：设置WAN接口作为DHCP客户端，使用DHCP方式获取IP地址。 PPPoE：设置WAN接口作为PPPoE客户端，如果您忘记了宽带账号或密码，请咨询宽带提供商：电信10000、移动10086、联通10010。 禁用：人为对接口进行禁用设置，此WAN接口将不再起作用。 if (canvas_support == true) document.write("<canvas id=progress_2 width=40px height=520px></canvas>"); else document.write("<canvas id=progress_2 style='width:40px;height:520px;'></canvas>"); WAN口设置 LAN口设置 无线网络

## /wlan_ap_ssid_config.asp

- title: SSID配置
- frames: 1
- forms: 1
- links: 0
- asp refs: 0
- goform refs: 1
- frame srcs: arp_tmp.htm
- form actions: /goform/aspForm
- goform refs: /goform/aspForm
- preview: 启用SSID SSID名称： (范围:1~31个字符) 加密方式： 不加密 WPA-PSK/WPA2-PSK加密 WPA2-PSK/WPA3-PSK加密 高级设置

