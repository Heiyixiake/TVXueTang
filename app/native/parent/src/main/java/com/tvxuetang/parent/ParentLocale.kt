package com.tvxuetang.parent

import android.content.Context
import android.content.res.Configuration
import java.util.Locale

/**
 * 家长端独立 App 的中文语言运行时（零三方依赖，遵守双权限红线）：
 * - 全端只支持简体中文 (`zh-CN`)，不再读取手机系统语言，也不提供语言切换；
 * - 保留原有方法签名，调用方无需改动。
 */
object ParentLocale {
    private const val PREF_FILE = "sotv_parent_prefs"
    private const val KEY_LANGUAGE = "language"
    const val SYSTEM = "system"
    const val LOCKED = "zh-CN"

    data class Option(val code: String, val nativeLabel: String)

    val OPTIONS = listOf(Option("zh-CN", "简体中文"))

    val SUPPORTED = OPTIONS.map { it.code }

    fun getSetting(context: Context): String = LOCKED

    fun setSetting(context: Context, value: String) {
        context.getSharedPreferences(PREF_FILE, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_LANGUAGE, LOCKED)
            .apply()
    }

    fun normalizeSetting(raw: String?): String = LOCKED

    fun matchSupported(tag: String?): String? = LOCKED

    fun effectiveCode(context: Context): String = LOCKED

    fun toJavaLocale(code: String): Locale = Locale.SIMPLIFIED_CHINESE

    fun wrap(base: Context): Context {
        val target = Locale.SIMPLIFIED_CHINESE
        Locale.setDefault(target)
        val cfg = Configuration(base.resources.configuration)
        cfg.setLocale(target)
        return base.createConfigurationContext(cfg)
    }
}
