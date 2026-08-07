include $(TOPDIR)/rules.mk

PKG_NAME:=luci-app-podkop-alt-dashboard
PKG_VERSION:=0.3.0
PKG_RELEASE:=0

PKG_LICENSE:=GPL-2.0-or-later
PKG_MAINTAINER:=rosenholt
PKG_BUILD_DEPENDS:=

include $(INCLUDE_DIR)/package.mk

define Package/luci-app-podkop-alt-dashboard
	SECTION:=luci
	CATEGORY:=LuCI
	SUBMENU:=3. Applications
	TITLE:=Podkop Alt Dashboard
	DEPENDS:=+luci-base +podkop
	PKGARCH:=all
endef

define Package/luci-app-podkop-alt-dashboard/description
	Compact LuCI dashboard for managing Podkop proxy URIs.
endef

define Build/Configure
endef

define Build/Compile
endef

define Package/luci-app-podkop-alt-dashboard/install
	$(INSTALL_DIR) $(1)/www/luci-static/resources/view/podkop_alt_dashboard
	$(INSTALL_DATA) ./htdocs/luci-static/resources/view/podkop_alt_dashboard/main.js $(1)/www/luci-static/resources/view/podkop_alt_dashboard/main.js
	$(INSTALL_DATA) ./htdocs/luci-static/resources/view/podkop_alt_dashboard/main_v2.js $(1)/www/luci-static/resources/view/podkop_alt_dashboard/main_v2.js
	$(INSTALL_DIR) $(1)/usr/share/luci/menu.d
	$(INSTALL_DATA) ./root/usr/share/luci/menu.d/luci-app-podkop-alt-dashboard.json $(1)/usr/share/luci/menu.d/luci-app-podkop-alt-dashboard.json
	$(INSTALL_DIR) $(1)/usr/share/rpcd/acl.d
	$(INSTALL_DATA) ./root/usr/share/rpcd/acl.d/luci-app-podkop-alt-dashboard.json $(1)/usr/share/rpcd/acl.d/luci-app-podkop-alt-dashboard.json
endef

define Package/luci-app-podkop-alt-dashboard/postrm
#!/bin/sh
[ -n "$${IPKG_INSTROOT}" ] && exit 0
rm -f /usr/share/luci/menu.d/luci-app-podkop-alt-dashboard.json
rm -f /usr/share/rpcd/acl.d/luci-app-podkop-alt-dashboard.json
rm -rf /www/luci-static/resources/view/podkop_alt_dashboard
exit 0
endef

$(eval $(call BuildPackage,luci-app-podkop-alt-dashboard))
