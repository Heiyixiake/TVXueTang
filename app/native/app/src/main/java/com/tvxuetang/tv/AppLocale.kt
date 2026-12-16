package com.tvxuetang.tv

import android.content.Context
import android.content.res.Configuration
import java.util.Locale

/**
 * 中文版语言运行时（零三方依赖，兼容 API 21+）：
 * - 全端只支持简体中文 (`zh-CN`)，设备系统语言、本地偏好、链接参数都不再切换界面语言；
 * - 保留原有方法签名，调用方无需改动；未知输入一律回落到 `zh-CN`。
 */
object AppLocale {
    const val SYSTEM = "system"
    const val LOCKED = "zh-CN"

    val SUPPORTED = listOf(LOCKED)
    val VALID_SETTINGS = listOf(LOCKED)

    /** 归一化配置值：无论传入什么都固定为 `zh-CN`。 */
    fun normalizeSetting(raw: String?): String = LOCKED

    /** 任意 BCP-47 / Android Locale 标识都映射到 `zh-CN`。 */
    fun matchSupported(tag: String?): String? = LOCKED

    /** 解析生效语言：固定 `zh-CN`，不再读取系统语言。 */
    fun resolveLocaleCode(setting: String?, systemLocale: Locale = systemLocale()): String = LOCKED

    /** 当前生效的语言代码（供 WebView 与局域网接口读取）。 */
    fun effectiveCode(context: Context): String = LOCKED

    fun systemLocale(): Locale = Locale.SIMPLIFIED_CHINESE

    fun toJavaLocale(code: String): Locale = Locale.SIMPLIFIED_CHINESE

    /** 在 Activity.attachBaseContext() 调用：强制以简体中文上下文创建界面资源。 */
    fun wrap(base: Context): Context {
        val target = Locale.SIMPLIFIED_CHINESE
        Locale.setDefault(target)
        val cfg = Configuration(base.resources.configuration)
        cfg.setLocale(target)
        return base.createConfigurationContext(cfg)
    }
}
