package com.tvxuetang.tv

/**
 * 本仓库（Heiyixiake/TVXueTang）的对外链接与固定发布标签，集中管理。
 * 首次启动引导页里的「家长端」二维码、更新页的「手动下载」都从这里取地址。
 */
object AppLinks {
    const val OWNER = "Heiyixiake"
    const val REPO = "TVXueTang"
    const val REPO_URL = "https://github.com/Heiyixiake/TVXueTang"
    const val RELEASES_URL = "$REPO_URL/releases"
    /** 固定发布标签：每次构建覆盖同名资产，二维码与下载直链长期有效 */
    const val FIXED_TAG = "xuetang-latest"
    const val TV_APK_URL = "$REPO_URL/releases/download/$FIXED_TAG/TVXueTang-TV.apk"
    const val MOBILE_APK_URL = "$REPO_URL/releases/download/$FIXED_TAG/TVXueTang-Mobile.apk"
    /** GitHub 备用下载源（国内较慢，仅作兜底） */
    const val PARENT_APK_URL_GITHUB = "$REPO_URL/releases/download/$FIXED_TAG/TVXueTang-Parent.apk"
    /** 家长端主下载源：Gitee 发行版国内直链（速度快、无需登录、固定 tag 长期有效） */
    const val PARENT_APK_URL = "https://gitee.com/jelly-mulberry/tvxuetang-apk/releases/download/$FIXED_TAG/TVXueTang-Parent.apk"
}
